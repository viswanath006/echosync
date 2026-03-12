"""
EcoSync-2 - Predictive Maintenance Module.

Monitors per-rack health using rolling z-score anomaly detection
on temperature, power, and fan speed patterns. Generates early
WARNING and CRITICAL alerts before hardware fails.
"""

import numpy as np  # type: ignore
from config import HEALTH_WINDOW, ZSCORE_WARNING, ZSCORE_CRITICAL  # type: ignore


def _zscore(history, window=HEALTH_WINDOW):
    """Return z-score of the latest value vs. the rolling window."""
    if len(history) < 5:
        return 0.0
    data = np.array(list(history[-window:]))
    mean = float(data.mean())
    std = float(data.std())
    if std < 0.01:
        return 0.0
    return float((data[-1] - mean) / std)


def analyse_health(datacenter):
    """
    Scan every rack for anomalies and return alerts.

    Returns
    -------
    alerts : list[dict]
        Each: {rack_id, severity, metric, value, zscore, message}
    """
    alerts = []

    for rack in datacenter.racks:
        if rack.status == "sleeping":
            continue

        # Temperature anomaly
        temp_z = _zscore(rack.temp_history)
        if abs(temp_z) >= ZSCORE_CRITICAL:
            rack.health_score = max(0.0, rack.health_score - 5.0)
            alerts.append({
                "rack_id": rack.rack_id,
                "severity": "CRITICAL",
                "metric": "temperature",
                "value": int(rack.temperature * 10) / 10.0,
                "zscore": int(temp_z * 100) / 100.0,
                "message": "Rack %d: Temperature anomaly - %.1f degC (z=%.1f). Possible cooling failure." % (rack.rack_id, rack.temperature, temp_z),
            })
        elif abs(temp_z) >= ZSCORE_WARNING:
            rack.health_score = max(0.0, rack.health_score - 1.0)
            alerts.append({
                "rack_id": rack.rack_id,
                "severity": "WARNING",
                "metric": "temperature",
                "value": int(rack.temperature * 10) / 10.0,
                "zscore": int(temp_z * 100) / 100.0,
                "message": "Rack %d: Unusual temperature trend - %.1f degC (z=%.1f)." % (rack.rack_id, rack.temperature, temp_z),
            })

        # Power anomaly
        power_z = _zscore(rack.power_history)
        if abs(power_z) >= ZSCORE_CRITICAL:
            rack.health_score = max(0.0, rack.health_score - 3.0)
            alerts.append({
                "rack_id": rack.rack_id,
                "severity": "CRITICAL",
                "metric": "power",
                "value": int(rack.power_watts * 10) / 10.0,
                "zscore": int(power_z * 100) / 100.0,
                "message": "Rack %d: Power spike - %.0fW (z=%.1f). Possible hardware fault." % (rack.rack_id, rack.power_watts, power_z),
            })
        elif abs(power_z) >= ZSCORE_WARNING:
            alerts.append({
                "rack_id": rack.rack_id,
                "severity": "WARNING",
                "metric": "power",
                "value": int(rack.power_watts * 10) / 10.0,
                "zscore": int(power_z * 100) / 100.0,
                "message": "Rack %d: Elevated power draw - %.0fW (z=%.1f)." % (rack.rack_id, rack.power_watts, power_z),
            })

        # Low health score alert
        if rack.health_score < 50:
            sev = "CRITICAL" if rack.health_score < 25 else "WARNING"
            alerts.append({
                "rack_id": rack.rack_id,
                "severity": sev,
                "metric": "health",
                "value": int(rack.health_score * 10) / 10.0,
                "zscore": 0,
                "message": "Rack %d: Health degraded to %.0f%% - schedule maintenance." % (rack.rack_id, rack.health_score),
            })

    return alerts
