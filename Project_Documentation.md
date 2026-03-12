# EcoSync-2 (The Grid-Sponge) Project Documentation

## 1. Project Overview
**EcoSync-2** (also known as "The Grid-Sponge") is a carbon-aware workload scheduler and AI-driven cooling optimization system for green data centers. The project aims to reduce carbon emissions and minimize energy consumption in data centers without compromising on performance. It achieves this by shifting workloads based on grid carbon intensity, migrating tasks to the most thermally efficient physical servers, and predicting cooling hardware failures before they happen.

## 2. Artificial Intelligence Models & Algorithms Used
The system's intelligence is split into four distinct AI modules, each targeting a specific optimization vector in the data center:

### A. Cooling Optimization (`ai_cooling.py`)
- **Algorithm:** Sliding-Window Linear Regression
- **Mechanism:** The AI constantly records the temperature of every server rack in the data center. It takes a sliding window (e.g., the last 10 time steps) and calculates the **linear regression slope (`np.polyfit`)** to determine if a zone is trending heavily towards overheating or overcooling.
- **Action:**
  - If a sudden temperature spike is predicted, the AI proactively ramps up the HVAC fans to maximum before a thermal critical threshold is breached.
  - If the temperature trend is dropping and servers are excessively cool, the AI throttles fans down, saving considerable baseline energy (reducing "Overcooling").

### B. Predictive Maintenance (`ai_predictive.py`)
- **Algorithm:** Rolling Z-Score Anomaly Detection
- **Mechanism:** To prevent catastrophic hardware failures (which lead to downtime and wasted energy), the module tracks the historical power draw and temperature for every single rack. It calculates the **Z-score** (standard score) of the current metrics against the rolling mean and standard deviation.
- **Action:** If a rack's behavior deviates significantly from its normal baseline (e.g., Z-score > 3.0), the system generates early WARNING and CRITICAL alerts, notifying technicians to investigate potential cooling blockages, power supply faults, or fan degradation.

### C. Renewable Energy Workload Shifter (`ai_renewable.py`)
- **Algorithm:** Carbon Intensity Thresholding
- **Mechanism:** The module monitors the simulated live power grid's "Carbon Score" (measured in gCO₂/kWh). It continuously compares this score against a high-carbon threshold.
- **Action:** 
  - **Grid is Dirty (High Carbon):** The AI automatically identifies and pauses low-priority batch workloads across the data center, deferring them to save power when fossil fuels are powering the grid.
  - **Grid is Clean (Ample Wind/Solar):** When the carbon intensity drops, the system resumes these deferred workloads, effectively "sponging" up excess green energy.

### D. Workload-Aware Energy Management (`ai_workload.py`)
- **Algorithm:** Efficiency-Scored Workload Migration
- **Mechanism:** The system scores every active server rack based on an **Efficiency Heuristic** (a weighted combination of CPU load and physical temperature). 
- **Action:** 
  - The AI continually migrates computationally heavy tasks from the hottest, most stressed server racks to the coolest, most efficient racks. 
  - If a rack becomes completely idle after offloading its tasks, the AI puts it into a "Deep Sleep" state (reducing its power draw to a minimal 5.0W), waking it up only when data center load demands it.

## 3. Web Dashboard Features (Frontend interface)
The user interface is built using React.js and Vite. It serves as the real-time control console for the data center operator, showcasing the real-time effects of the AI optimizations.

**Key UI Components to highlight to the faculty:**
- **Dynamic Heatmap Grid:** A 4x5 visual thermal map that changes color in real-time as server temperature rises and falls. You can visually see the `ai_cooling` module throttle heat spikes.
- **KPI Dashboard:** Displays critical overarching metrics such as **Total Power (kW)**, **PUE** (Power Usage Effectiveness - a key metric in data center efficiency), and **Average Temperature**.
- **Real-time Server Table:** Shows the granular status of every rack, including CPU Load, Fan Speed, Power Watts, and the number of active tasks running on it.
- **Live Energy Charts:** Automatically scrolling time-series graphs (Chart.js) that plot Power Consumption over time.
- **Alerts Panel:** When `ai_predictive.py` detects a Z-score anomaly on a server's metrics, a visible alert is thrown into this panel for the operator's attention.
- **Eco-Mode Toggle:** A manual override switch that allows exactly a direct comparison. Turning Eco-Mode ON activates the Grid-Sponge AI modules (shifting tasks, optimizing cooling, lowering PUE). Turning it OFF demonstrates the baseline, less-efficient data center operation.
- **Impact Stats:** Shows cumulative tracking of **kg CO₂ Saved** and **kWh of Energy Shifted** to green power, calculating the project's bottom-line environmental impact.

## 4. Technology Stack Summary
- **Backend:** Python, Flask server, NumPy for statistical and matrix math (Linear Regression, Z-Scores).
- **Frontend:** React.js, Vite, Vanilla CSS, Chart.js for data visualization.
- **Simulation Engine:** A custom-built Python physical simulator (`simulator.py`) mimicking thermal dynamics, ambient room temperature pulls, and CPU task loads for 20 simulated racks across 4 HVAC zones.
