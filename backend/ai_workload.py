"""
EcoSync-2 - Workload-Aware Energy Management Module.

Distributes tasks to the most energy-efficient racks,
powers down idle racks, and balances utilisation.
"""

import random
from config import (  # type: ignore
    IDLE_CPU_THRESHOLD, IDLE_TICKS_TO_SLEEP,
    MIGRATION_TEMP_HEADROOM,
)


def optimize_workload(datacenter):
    """
    Migrate tasks from overloaded / hot racks to efficient, cool racks.
    Power down consistently idle racks.

    Returns
    -------
    events : list[dict]
        Migration and power-down events.
    power_saved_w : float
        Estimated watts saved.
    """
    events = []
    savings = []

    active_racks = [r for r in datacenter.racks if r.status != "sleeping"]
    if len(active_racks) < 2:
        return events, 0.0

    # Sort racks by "efficiency score" (lower temperature + lower CPU = better destination)
    def efficiency_score(rack):
        return rack.temperature + rack.cpu_load * 0.3

    sorted_racks = sorted(active_racks, key=efficiency_score)
    coolest = []
    for _i, _r in enumerate(sorted_racks):
        if _i < 5:
            coolest.append(_r)
    hottest = []
    for _i, _r in enumerate(sorted_racks):
        if _i >= len(sorted_racks) - 5:
            hottest.append(_r)

    # Migrate from hottest to coolest
    for hot_rack in hottest:
        if hot_rack.temperature < 30 or not hot_rack.tasks:
            continue

        for cool_rack in coolest:
            if cool_rack.rack_id == hot_rack.rack_id:
                continue
            if hot_rack.temperature - cool_rack.temperature < MIGRATION_TEMP_HEADROOM:
                continue
            if cool_rack.cpu_load > 75:
                continue

            # Pick the heaviest task to migrate
            movable = sorted(hot_rack.tasks, key=lambda t: t.cpu_demand, reverse=True)
            task = movable[0]

            hot_rack.tasks.remove(task)
            cool_rack.tasks.append(task)

            events.append({
                "type": "MIGRATION",
                "task": task.name,
                "from_rack": hot_rack.rack_id,
                "to_rack": cool_rack.rack_id,
                "reason": "Rack %d at %.1f degC -> Rack %d at %.1f degC" % (hot_rack.rack_id, hot_rack.temperature, cool_rack.rack_id, cool_rack.temperature),
            })
            break

    # Power down idle racks
    for rack in active_racks:
        if rack.idle_ticks >= IDLE_TICKS_TO_SLEEP and rack.cpu_load < IDLE_CPU_THRESHOLD:
            old_power = rack.power_watts
            rack.status = "sleeping"
            rack.fan_speed = 0
            rack.power_watts = 5.0
            saved = old_power - 5.0
            savings.append(saved)
            events.append({
                "type": "POWER_DOWN",
                "rack": rack.rack_id,
                "reason": "Rack %d idle for %d ticks - powered down (saved %.0fW)" % (rack.rack_id, rack.idle_ticks, saved),
            })

    # Wake up sleeping racks if we're overloaded
    sleeping = [r for r in datacenter.racks if r.status == "sleeping"]
    overloaded = [r for r in active_racks if r.cpu_load > 85]
    if overloaded and sleeping:
        wake = sleeping[0]
        wake.status = "running"
        wake.fan_speed = 50
        wake.idle_ticks = 0
        # Move a task to the woken rack
        if overloaded[0].tasks:
            task = overloaded[0].tasks.pop()
            wake.tasks.append(task)
            events.append({
                "type": "WAKE_UP",
                "rack": wake.rack_id,
                "reason": "Rack %d woken to offload Rack %d" % (wake.rack_id, overloaded[0].rack_id),
            })

    total_saved = 0.0
    for s in savings:
        total_saved = total_saved + s
    return events, int(total_saved * 10) / 10.0
