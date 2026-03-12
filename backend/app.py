"""
EcoSync-2 — Flask API Server.

Serves the React dashboard with real-time data center state,
AI optimisation results, and control endpoints.
"""

import threading
import time
from typing import Any
from flask import Flask, jsonify, request  # type: ignore
from flask_cors import CORS  # type: ignore

from config import TICK_INTERVAL_S, HISTORY_MAX_POINTS # type: ignore
from simulator import DataCenter # type: ignore
import carbon_tracker # type: ignore
from ai_cooling import optimize_cooling # type: ignore
from ai_workload import optimize_workload # type: ignore
from ai_renewable import optimize_renewable, get_stats as renewable_stats # type: ignore
from ai_predictive import analyse_health # type: ignore

# ── Initialise ──────────────────────────────────────────────────────
app = Flask(__name__)
CORS(app)

dc = DataCenter()

# Optimisation log (ring buffer)
opt_log: list[dict[str, Any]] = []
LOG_MAX = 200

carbon_history: list[dict[str, Any]] = []


def _append_log(entries):
    for e in entries:
        opt_log.append(e)
    while len(opt_log) > LOG_MAX:
        opt_log.pop(0)


# ── Background ticker ──────────────────────────────────────────────

def _bg_tick():
    while True:
        time.sleep(TICK_INTERVAL_S)
        _do_tick()


def _do_tick():
    carbon_snap = carbon_tracker.snapshot()
    carbon_history.append(carbon_snap)
    if len(carbon_history) > HISTORY_MAX_POINTS:
        carbon_history.pop(0)

    if dc.eco_mode:
        # Run all AI modules
        cooling_actions, cooling_saved = optimize_cooling(dc)
        workload_events, workload_saved = optimize_workload(dc)
        renewable_events, co2_saved = optimize_renewable(dc, carbon_snap)
        alerts = analyse_health(dc)

        _append_log([
            {"tick": dc.tick_count, "module": "cooling", **a} for a in cooling_actions
        ])
        _append_log([
            {"tick": dc.tick_count, "module": "workload", **e} for e in workload_events
        ])
        _append_log([
            {"tick": dc.tick_count, "module": "renewable", **e} for e in renewable_events
        ])

        dc.tick(cooling_modifier=1.3)
    else:
        dc.tick(cooling_modifier=1.0)


ticker_thread = threading.Thread(target=_bg_tick, daemon=True)


# ── API Routes ──────────────────────────────────────────────────────

@app.route("/api/status")
def api_status():
    """Full data center snapshot."""
    snap = dc.snapshot()
    snap["renewable"] = renewable_stats()
    return jsonify(snap)


@app.route("/api/heatmap")
def api_heatmap():
    """4×5 temperature grid."""
    return jsonify({"grid": dc.heatmap_grid()})


@app.route("/api/carbon")
def api_carbon():
    """Current carbon metrics + recent history."""
    current = carbon_tracker.snapshot()
    return jsonify({
        "current": current,
        "history": carbon_history[-60:],  # type: ignore
    })


@app.route("/api/alerts")
def api_alerts():
    """Predictive maintenance alerts."""
    alerts = analyse_health(dc)
    return jsonify({"alerts": alerts})


@app.route("/api/ecomode", methods=["POST"])
def api_ecomode():
    """Toggle eco-mode on/off."""
    body = request.get_json(silent=True) or {}
    if "enabled" in body:
        dc.eco_mode = bool(body["enabled"])
    else:
        dc.eco_mode = not dc.eco_mode
    return jsonify({"eco_mode": dc.eco_mode})


@app.route("/api/zone_history")
def api_zone_history():
    """Average temperature history per zone."""
    from config import ZONES
    zone_histories = []
    for z in range(ZONES):
        racks_in_zone = [r for r in dc.racks if r.zone_id == z]
        if not racks_in_zone or not racks_in_zone[0].temp_history:
            zone_histories.append([])
            continue
        hist_len = len(racks_in_zone[0].temp_history)
        avg_hist = []
        for i in range(hist_len):
            avg_temp = sum(r.temp_history[i] for r in racks_in_zone if i < len(r.temp_history)) / len(racks_in_zone)
            avg_hist.append(int(avg_temp * 10) / 10.0)
        zone_histories.append(avg_hist)
    return jsonify({"zone_history": zone_histories})


@app.route("/api/history")
def api_history():
    """Time-series data for charts."""
    return jsonify({
        "total_power": dc.total_power_history[-60:],
        "avg_temp": dc.avg_temp_history[-60:],
        "pue": dc.pue_history[-60:],
        "carbon_scores": [c["carbon_score"] for c in carbon_history[-60:]],  # type: ignore
        "renewable_pct": [c["renewable_pct"] for c in carbon_history[-60:]],  # type: ignore
    })


@app.route("/api/logs")
def api_logs():
    """Optimisation event log."""
    return jsonify({"logs": opt_log[-50:]})  # type: ignore


@app.route("/api/tick", methods=["POST"])
def api_tick():
    """Manually advance one tick."""
    _do_tick()
    return jsonify({"tick": dc.tick_count})


# ── Entry point ─────────────────────────────────────────────────────

if __name__ == "__main__":
    ticker_thread.start()
    print("🌿 EcoSync-2 API running on http://localhost:5000")
    app.run(host="0.0.0.0", port=5000, debug=False)
