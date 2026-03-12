"""
EcoSync-2 Configuration — Global constants and tunables.
"""

# ── Data Center Layout ──────────────────────────────────────────────
NUM_RACKS = 20
ZONES = 4                       # HVAC zones (5 racks per zone)
RACKS_PER_ZONE = NUM_RACKS // ZONES

# ── Thermal Model ───────────────────────────────────────────────────
AMBIENT_TEMP_C = 22.0           # baseline room temperature
THERMAL_COEFF = 0.18            # °C rise per 1 % CPU
HUMIDITY_BASE = 45.0            # baseline humidity %
HUMIDITY_NOISE = 5.0            # ± randomness

# Cooling thresholds
TEMP_WARNING = 32.0             # °C — start aggressive cooling
TEMP_CRITICAL = 38.0            # °C — emergency alert
TEMP_OVERCOOL = 18.0            # °C — reduce cooling to save energy

# ── Power Model ─────────────────────────────────────────────────────
IDLE_POWER_W = 80               # watts when CPU ≈ 0 %
MAX_POWER_W = 450               # watts at 100 % CPU
FAN_BASE_POWER_W = 15           # per-rack fan idle draw

# ── PUE ─────────────────────────────────────────────────────────────
PUE_BASELINE = 1.60             # before optimisation
PUE_OPTIMISED = 1.15            # with full eco-mode

# ── Carbon / Renewable ──────────────────────────────────────────────
CARBON_HIGH_THRESHOLD = 70      # score above which grid is "dirty"
CARBON_LOW_THRESHOLD = 30       # score below which grid is "clean"
CO2_PER_KWH_GRID = 0.82        # kg CO₂ per kWh (coal-heavy grid)
CO2_PER_KWH_RENEWABLE = 0.02   # kg CO₂ per kWh (solar/wind)

# ── Workload ────────────────────────────────────────────────────────
IDLE_CPU_THRESHOLD = 5.0        # % — rack considered idle
IDLE_TICKS_TO_SLEEP = 3         # ticks idle before power-down
MIGRATION_TEMP_HEADROOM = 4.0   # destination must be this many °C cooler

# ── Predictive Maintenance ──────────────────────────────────────────
HEALTH_WINDOW = 20              # rolling window for anomaly detection
ZSCORE_WARNING = 2.0            # z-score for WARNING alert
ZSCORE_CRITICAL = 3.0           # z-score for CRITICAL alert

# ── Simulation Timing ──────────────────────────────────────────────
TICK_INTERVAL_S = 2             # seconds between auto-ticks
HISTORY_MAX_POINTS = 120        # time-series buffer size
