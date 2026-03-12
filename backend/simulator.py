"""
EcoSync-2 — Data Center Simulation Engine.

Simulates 20 server racks across 4 HVAC zones with realistic
CPU load, temperature, humidity, power, and task dynamics.
"""

import random
import math
import time
from config import (  # type: ignore
    NUM_RACKS, ZONES, RACKS_PER_ZONE,
    AMBIENT_TEMP_C, THERMAL_COEFF, HUMIDITY_BASE, HUMIDITY_NOISE,
    IDLE_POWER_W, MAX_POWER_W, FAN_BASE_POWER_W,
    HISTORY_MAX_POINTS,
)

# ── Task ────────────────────────────────────────────────────────────

class Task:
    _id_counter = 0

    def __init__(self, name=None, priority="low", cpu_demand=None):
        Task._id_counter += 1
        self.id = Task._id_counter
        self.name = name or f"task-{self.id}"
        self.priority = priority                      # "high" | "low"
        self.cpu_demand = cpu_demand or random.uniform(5, 25)
        self.paused = False

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "priority": self.priority,
            "cpu_demand": round(self.cpu_demand, 1),
            "paused": self.paused,
        }


# ── Server Rack ─────────────────────────────────────────────────────

class ServerRack:
    def __init__(self, rack_id, zone_id):
        self.rack_id = rack_id
        self.zone_id = zone_id
        self.cpu_load = random.uniform(20, 70)        # %
        self.temperature = AMBIENT_TEMP_C + THERMAL_COEFF * self.cpu_load
        self.humidity = HUMIDITY_BASE + random.uniform(-HUMIDITY_NOISE, HUMIDITY_NOISE)
        self.fan_speed = 50.0                         # % of max
        self.status = "running"                       # running | idle | sleeping | alert
        self.health_score = 100.0                     # 0–100
        self.idle_ticks = 0
        self.power_watts = self._calc_power()
        self.tasks: list[Task] = []

        # history buffers
        self.temp_history: list[float] = []
        self.power_history: list[float] = []
        self.cpu_history: list[float] = []

        # Seed initial tasks
        for _ in range(random.randint(1, 4)):
            pri = random.choice(["high", "low"])
            self.tasks.append(Task(priority=pri))

    # ── helpers ──

    def _calc_power(self):
        if self.status == "sleeping":
            return 5.0
        base = IDLE_POWER_W + (MAX_POWER_W - IDLE_POWER_W) * (self.cpu_load / 100.0)
        fan_draw = FAN_BASE_POWER_W * (self.fan_speed / 100.0)
        return base + fan_draw

    def _effective_cpu(self):
        return sum(t.cpu_demand for t in self.tasks if not t.paused)

    # ── tick ──

    def tick(self, cooling_modifier=1.0):
        if self.status == "sleeping":
            self.temperature += (AMBIENT_TEMP_C - self.temperature) * 0.3
            self.power_watts = 5.0
            self._record()
            return

        # CPU from tasks + noise
        task_cpu = self._effective_cpu()
        self.cpu_load = min(100.0, max(0.0, task_cpu + random.uniform(-3, 3)))

        # Temperature physics
        heat_gen = THERMAL_COEFF * self.cpu_load
        
        # If eco mode is off, the cooling modifier is 1.0. If on, it's 1.3.
        # Reduce the baseline cooling effect so that ambient heat and CPU load naturally warm it up 
        cooling_effect = (self.fan_speed / 100.0) * 3.0 * cooling_modifier
        
        # Calculate temperature delta
        delta_temp = (heat_gen - cooling_effect) * 0.15
        
        # Ambient temp slowly pulls it towards 22C
        ambient_pull = (AMBIENT_TEMP_C - self.temperature) * 0.05
        
        self.temperature += delta_temp + ambient_pull + random.uniform(-0.1, 0.1)
        self.temperature = max(15.0, min(50.0, self.temperature))

        # Humidity
        self.humidity = HUMIDITY_BASE + random.uniform(-HUMIDITY_NOISE, HUMIDITY_NOISE)

        # Fan speed auto-adjust
        if self.temperature > 35:
            self.fan_speed = min(100.0, self.fan_speed + 10.0)
        elif self.temperature < 22:
            self.fan_speed = max(20.0, self.fan_speed - 5.0)

        # Power
        self.power_watts = self._calc_power()

        # Status
        if self.cpu_load < 5:
            self.idle_ticks += 1
            self.status = "idle"
        else:
            self.idle_ticks = 0
            self.status = "running"

        # Health (simple degradation from overheating)
        if self.temperature > 38:
            self.health_score = max(0.0, self.health_score - random.uniform(0.5, 2.0))
        elif self.health_score < 100:
            self.health_score = min(100.0, self.health_score + 0.1)

        self._record()

    def _record(self):
        self.temp_history.append(int(self.temperature * 100) / 100.0)
        self.power_history.append(int(self.power_watts * 100) / 100.0)
        self.cpu_history.append(int(self.cpu_load * 100) / 100.0)
        for buf in (self.temp_history, self.power_history, self.cpu_history):
            if len(buf) > HISTORY_MAX_POINTS:
                buf.pop(0)

    def to_dict(self):
        return {
            "rack_id": self.rack_id,
            "zone_id": self.zone_id,
            "cpu_load": int(self.cpu_load * 10) / 10.0,
            "temperature": int(self.temperature * 10) / 10.0,
            "humidity": int(self.humidity * 10) / 10.0,
            "fan_speed": int(self.fan_speed * 10) / 10.0,
            "power_watts": int(self.power_watts * 10) / 10.0,
            "status": self.status,
            "health_score": int(self.health_score * 10) / 10.0,
            "tasks": [t.to_dict() for t in self.tasks],
            "task_count": len(self.tasks),
        }


# ── Data Center ─────────────────────────────────────────────────────

class DataCenter:
    def __init__(self):
        self.racks: list[ServerRack] = []
        self.tick_count = 0
        self.eco_mode = False

        for i in range(NUM_RACKS):
            zone = i // RACKS_PER_ZONE
            self.racks.append(ServerRack(rack_id=i + 1, zone_id=zone))

        # Global history buffers
        self.total_power_history: list[float] = []
        self.avg_temp_history: list[float] = []
        self.pue_history: list[float] = []

    def tick(self, cooling_modifier=1.0):
        self.tick_count += 1

        # Occasionally spawn / remove tasks to keep things dynamic
        if self.tick_count % 3 == 0:
            rack = random.choice(self.racks)
            if rack.status == "sleeping":
                rack.status = "running"
                rack.fan_speed = 50.0
                rack.idle_ticks = 0
            pri = random.choice(["high", "low"])
            rack.tasks.append(Task(priority=pri))

        if self.tick_count % 5 == 0:
            for rack in self.racks:
                if rack.tasks and random.random() < 0.3:
                    rack.tasks.pop(random.randint(0, len(rack.tasks) - 1))

        for rack in self.racks:
            rack.tick(cooling_modifier)

        # Record global stats
        total_p = self.total_power()
        avg_t = self.avg_temperature()
        pue = self.current_pue()
        self.total_power_history.append(int(total_p * 10) / 10.0)
        self.avg_temp_history.append(int(avg_t * 10) / 10.0)
        self.pue_history.append(int(pue * 100) / 100.0)
        for buf in (self.total_power_history, self.avg_temp_history, self.pue_history):
            if len(buf) > HISTORY_MAX_POINTS:
                buf.pop(0)

    # ── aggregates ──

    def total_power(self):
        return sum(r.power_watts for r in self.racks)

    def avg_temperature(self):
        temps = [r.temperature for r in self.racks if r.status != "sleeping"]
        return sum(temps) / len(temps) if temps else 0

    def active_rack_count(self):
        return sum(1 for r in self.racks if r.status != "sleeping")

    def total_tasks(self):
        return sum(len(r.tasks) for r in self.racks)

    def current_pue(self):
        from config import PUE_BASELINE, PUE_OPTIMISED  # type: ignore
        if self.eco_mode:
            return PUE_OPTIMISED + random.uniform(-0.02, 0.05)
        return PUE_BASELINE + random.uniform(-0.05, 0.08)

    def heatmap_grid(self):
        """Return 4×5 temperature grid (zones × racks_per_zone)."""
        grid = []
        for z in range(ZONES):
            row = []
            for r_idx in range(RACKS_PER_ZONE):
                rack = self.racks[z * RACKS_PER_ZONE + r_idx]
                row.append(int(rack.temperature * 10) / 10.0)
            grid.append(row)
        return grid

    def snapshot(self):
        tp = self.total_power()
        return {
            "tick": self.tick_count,
            "eco_mode": self.eco_mode,
            "total_power_w": int(tp * 10) / 10.0,
            "total_power_kw": int(tp / 1000 * 100) / 100.0,
            "avg_temperature": int(self.avg_temperature() * 10) / 10.0,
            "pue": int(self.current_pue() * 100) / 100.0,
            "active_racks": self.active_rack_count(),
            "total_tasks": self.total_tasks(),
            "racks": [r.to_dict() for r in self.racks],
        }
