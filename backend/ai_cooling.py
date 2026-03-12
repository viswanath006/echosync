"""
EcoSync-2 - AI Cooling Optimization Module.

Predicts temperature spikes using sliding-window linear regression
and adjusts per-zone cooling intensity to prevent overheating
while avoiding wasteful overcooling.
"""

import numpy as np  # type: ignore
from config import (  # type: ignore
    TEMP_WARNING, TEMP_CRITICAL, TEMP_OVERCOOL,
    ZONES, RACKS_PER_ZONE,
)


def _predict_trend(history, window=10):
    """Simple linear regression slope over the last *window* points."""
    if len(history) < 3:
        return 0.0
    data = list(history[-window:])
    x = np.arange(len(data))
    coeffs = np.polyfit(x, data, 1)
    return float(coeffs[0])


def optimize_cooling(datacenter):
    """
    Analyse each HVAC zone and return cooling actions.

    Returns
    -------
    actions : list[dict]
        Each dict: {zone, action, detail, energy_saved_w}
    total_saved_w : float
        Estimated watts saved by this optimisation pass.
    """
    actions = []
    total_saved = 0.0

    for zone_id in range(ZONES):
        zone_racks = datacenter.racks[
            zone_id * RACKS_PER_ZONE : (zone_id + 1) * RACKS_PER_ZONE
        ]

        zone_temps = [
            r.temperature for r in zone_racks if r.status != "sleeping"
        ]
        if not zone_temps:
            continue

        avg_temp = sum(zone_temps) / len(zone_temps)
        max_temp = max(zone_temps)

        # Predict if zone is trending hotter
        combined_history = []
        for r in zone_racks:
            combined_history.extend(r.temp_history[-10:])
        trend = _predict_trend(combined_history) if combined_history else 0.0

        # -- Decision logic --
        if max_temp >= TEMP_CRITICAL or (trend > 0.5 and avg_temp > TEMP_WARNING):
            # Aggressive cooling
            for r in zone_racks:
                r.fan_speed = min(100, r.fan_speed + 20)
            actions.append({
                "zone": zone_id,
                "action": "AGGRESSIVE_COOLING",
                "detail": (
                    "Zone %d max %.1f degC "
                    "(trend +%.2f degC/tick) -> fans to max"
                ) % (zone_id, max_temp, trend),
                "energy_saved_w": 0.0,
            })

        elif avg_temp < TEMP_OVERCOOL:
            # Overcooling - reduce fans to save energy
            saved_zone = 0.0
            for r in zone_racks:
                reduction = min(15, r.fan_speed - 20)
                if reduction > 0:
                    r.fan_speed = max(20, r.fan_speed - reduction)
                    saved_zone = saved_zone + reduction * 0.8
            total_saved = total_saved + saved_zone
            actions.append({
                "zone": zone_id,
                "action": "REDUCE_OVERCOOLING",
                "detail": (
                    "Zone %d avg %.1f degC < %s degC - fans reduced"
                ) % (zone_id, avg_temp, TEMP_OVERCOOL),
                "energy_saved_w": int(saved_zone * 10) / 10.0,
            })

        elif trend < -0.2 and avg_temp < 28:
            # Temps are dropping, ease off a bit
            saved_zone = 0.0
            for r in zone_racks:
                r.fan_speed = max(30, r.fan_speed - 5)
                saved_zone = saved_zone + 4.0
            total_saved = total_saved + saved_zone
            actions.append({
                "zone": zone_id,
                "action": "ECO_COOLING",
                "detail": "Zone %d cooling trend detected - easing fans" % zone_id,
                "energy_saved_w": int(saved_zone * 10) / 10.0,
            })

        else:
            actions.append({
                "zone": zone_id,
                "action": "NORMAL",
                "detail": "Zone %d avg %.1f degC - nominal" % (zone_id, avg_temp),
                "energy_saved_w": 0.0,
            })

    return actions, int(total_saved * 10) / 10.0
