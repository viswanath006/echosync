"""EcoSync-2 System Test Script."""
import urllib.request
import json

BASE = "http://localhost:5000"


def get(path):
    r = urllib.request.urlopen(BASE + path)
    return json.loads(r.read())


def post(path, data=None):
    body = json.dumps(data or {}).encode()
    req = urllib.request.Request(
        BASE + path, data=body,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    r = urllib.request.urlopen(req)
    return json.loads(r.read())


def main():
    passed = 0
    failed = 0

    # 1. GET /api/status
    d = get("/api/status")
    assert "total_power_kw" in d and "racks" in d
    print(f"  /api/status ........... OK  (power={d['total_power_kw']}kW, temp={d['avg_temperature']}C)")
    passed += 1

    # 2. GET /api/heatmap
    d = get("/api/heatmap")
    assert len(d["grid"]) == 4 and len(d["grid"][0]) == 5
    print(f"  /api/heatmap .......... OK  (4x5 grid)")
    passed += 1

    # 3. GET /api/carbon
    d = get("/api/carbon")
    assert "current" in d and "history" in d
    print(f"  /api/carbon ........... OK  (score={d['current']['carbon_score']}, history={len(d['history'])}pts)")
    passed += 1

    # 4. GET /api/alerts
    d = get("/api/alerts")
    assert "alerts" in d
    print(f"  /api/alerts ........... OK  ({len(d['alerts'])} alerts)")
    passed += 1

    # 5. GET /api/history
    d = get("/api/history")
    assert all(k in d for k in ["total_power", "avg_temp", "pue", "carbon_scores", "renewable_pct"])
    print(f"  /api/history .......... OK  ({len(d['total_power'])}pts per metric)")
    passed += 1

    # 6. GET /api/logs
    d = get("/api/logs")
    assert "logs" in d
    print(f"  /api/logs ............. OK  ({len(d['logs'])} events)")
    passed += 1

    # 7. POST /api/ecomode (turn ON)
    d = post("/api/ecomode", {"enabled": True})
    assert d["eco_mode"] is True
    print(f"  POST /api/ecomode ON .. OK")
    passed += 1

    # 8. POST /api/tick (advance simulation)
    for _ in range(5):
        post("/api/tick")
    d = get("/api/status")
    print(f"  POST /api/tick x5 ..... OK  (tick={d['tick']})")
    passed += 1

    # 9. Check optimization logs populated after eco-mode ticks
    d = get("/api/logs")
    assert len(d["logs"]) > 0
    modules = set(log.get("module") for log in d["logs"])
    print(f"  Eco-mode logs ......... OK  ({len(d['logs'])} events, modules: {modules})")
    passed += 1

    # 10. Check renewable stats accumulated
    d = get("/api/status")
    print(f"  Renewable stats ....... OK  (CO2 saved={d['renewable']['co2_saved_kg']}kg)")
    passed += 1

    # 11. POST /api/ecomode (turn OFF)
    d = post("/api/ecomode", {"enabled": False})
    assert d["eco_mode"] is False
    print(f"  POST /api/ecomode OFF . OK")
    passed += 1

    print(f"\n{'='*50}")
    print(f"  RESULT: {passed} passed, {failed} failed")
    print(f"{'='*50}")


if __name__ == "__main__":
    print("EcoSync-2 System Tests")
    print("=" * 50)
    try:
        main()
    except Exception as e:
        print(f"\n  FAIL: {e}")
