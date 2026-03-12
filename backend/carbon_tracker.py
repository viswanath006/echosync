"""
EcoSync-2 — Carbon Intensity & Renewable Energy Tracker.

Generates a realistic sinusoidal carbon score that mimics
India's solar-heavy renewable profile (low carbon at midday,
high carbon at night).
"""

import math
import time
import random

# ── Internal state ──────────────────────────────────────────────────
_start_time = time.time()


def _time_of_day_factor():
    """Return 0-1 factor where 0 = midday (clean) and 1 = midnight (dirty)."""
    elapsed = time.time() - _start_time
    # One full "day" cycle every 120 seconds for demo speed
    cycle = (elapsed % 120) / 120.0          # 0 → 1
    return (1 + math.cos(2 * math.pi * cycle)) / 2   # peaks at cycle=0.5


def get_carbon_score() -> float:
    """Return carbon intensity score 0–100 (higher = dirtier grid)."""
    base = _time_of_day_factor() * 100
    val = min(100.0, max(0.0, float(base) + random.uniform(-5.0, 5.0)))
    return round(float(val), 1)  # type: ignore


def get_energy_source(score: float | None = None) -> str:
    """Return human-readable primary energy source label."""
    if score is None:
        score = get_carbon_score()
    if score < 30:
        return "Solar"
    elif score < 55:
        return "Mixed (Solar + Grid)"
    elif score < 75:
        return "Grid"
    else:
        return "Coal-heavy Grid"


def get_renewable_pct(score: float | None = None) -> float:
    """Estimated renewable % based on carbon score."""
    if score is None:
        score = get_carbon_score()
    val = max(0.0, min(100.0, 100.0 - float(score) + random.uniform(-3.0, 3.0)))
    return round(float(val), 1)  # type: ignore


def get_solar_available(score: float | None = None) -> bool:
    if score is None:
        score = get_carbon_score()
    return score < 50


def get_wind_available() -> bool:
    """Wind availability is stochastic."""
    return random.random() < 0.4


def snapshot():
    score = get_carbon_score()
    return {
        "carbon_score": score,
        "energy_source": get_energy_source(score),
        "renewable_pct": get_renewable_pct(score),
        "solar_available": get_solar_available(score),
        "wind_available": get_wind_available(),
    }
