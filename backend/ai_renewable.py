"""
EcoSync-2 - Renewable Energy Optimization Module.

Shifts workloads towards periods of high renewable availability
and defers non-critical tasks when the grid is carbon-intensive.
"""

from config import CARBON_HIGH_THRESHOLD, CO2_PER_KWH_GRID, CO2_PER_KWH_RENEWABLE  # type: ignore
import carbon_tracker  # type: ignore


# Cumulative stats stored in a mutable container to avoid global mutation issues
_stats = {"co2_saved_kg": 0.0, "energy_shifted_kwh": 0.0}


def reset_stats():
    _stats["co2_saved_kg"] = 0.0
    _stats["energy_shifted_kwh"] = 0.0


def get_stats():
    return {
        "co2_saved_kg": int(_stats["co2_saved_kg"] * 1000) / 1000.0,
        "energy_shifted_kwh": int(_stats["energy_shifted_kwh"] * 1000) / 1000.0,
    }


def optimize_renewable(datacenter, carbon_snapshot=None):
    """
    If carbon score is HIGH:
        Pause all low-priority tasks (defer to cleaner window).
    If carbon score is LOW (solar/wind ample):
        Resume paused tasks; schedule heavy batch work now.

    Returns
    -------
    events : list[dict]
    co2_saved : float  (kg this tick)
    """
    if carbon_snapshot is None:
        carbon_snapshot = carbon_tracker.snapshot()

    score = carbon_snapshot["carbon_score"]
    events = []
    co2_this_tick = 0.0

    if score > CARBON_HIGH_THRESHOLD:
        # Dirty grid: pause low-priority tasks
        paused_tasks = []
        power_deferred = 0.0
        for rack in datacenter.racks:
            if rack.status == "sleeping":
                continue
            for task in rack.tasks:
                if task.priority == "low" and not task.paused:
                    task.paused = True
                    paused_tasks.append(task)
                    power_deferred = power_deferred + task.cpu_demand * 2.0

        if len(paused_tasks) > 0:
            # CO2 saved = deferred power x (grid CO2 - renewable CO2)
            kwh = (power_deferred / 1000.0) * (2.0 / 3600.0)
            co2_this_tick = kwh * (CO2_PER_KWH_GRID - CO2_PER_KWH_RENEWABLE)
            _stats["co2_saved_kg"] = _stats["co2_saved_kg"] + co2_this_tick
            _stats["energy_shifted_kwh"] = _stats["energy_shifted_kwh"] + kwh

            events.append({
                "type": "CARBON_PAUSE",
                "detail": "Carbon score %.0f > %s - paused %d low-priority tasks" % (score, CARBON_HIGH_THRESHOLD, len(paused_tasks)),
                "co2_saved_kg": int(co2_this_tick * 10000) / 10000.0,
            })
    else:
        # Clean grid: resume paused tasks
        resumed_tasks = []
        for rack in datacenter.racks:
            for task in rack.tasks:
                if task.paused:
                    task.paused = False
                    resumed_tasks.append(task)

        if len(resumed_tasks) > 0:
            events.append({
                "type": "CARBON_RESUME",
                "detail": "Carbon score %.0f - resumed %d deferred tasks on clean grid" % (score, len(resumed_tasks)),
            })

    return events, int(co2_this_tick * 10000) / 10000.0
