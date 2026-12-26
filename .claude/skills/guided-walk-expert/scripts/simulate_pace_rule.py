#!/usr/bin/env python3
"""How often would a pace rule scold a perfectly steady walker because of GPS noise?

python scripts/simulate_pace_rule.py --kmh 5.8 --window 90 --slow 12 --hold 30 [--minutes 20] [--error 5]
Speed is computed from positions. Simulation only: confirm outdoors. Aim for under 5%.
"""
import argparse, math, random


def false_rate(kmh, window, pct, hold, minutes=20, error=5.0, tau=60, runs=300, seed=1):
    rng = random.Random(seed)
    v, n = kmh / 3.6, int(minutes * 60)
    sigma = error / math.sqrt(2)          # error is a 2D radius, sigma is along the path
    a = math.exp(-1 / tau)                # errors drift over about tau seconds
    step = sigma * math.sqrt(1 - a * a)
    hits = 0
    for _ in range(runs):
        e, x, run = rng.gauss(0, sigma), [], 0
        for i in range(n):
            x.append(v * i + e)
            e = a * e + rng.gauss(0, step)
            if i >= window:
                s = (x[i] - x[i - window]) / window
                out = s < v * (1 - pct / 100) if pct > 0 else s > v * (1 - pct / 100)
                run = run + 1 if out else 0
                if run >= hold:
                    hits += 1
                    break
    return hits / runs


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--kmh", type=float, required=True)
    p.add_argument("--window", type=int, required=True, help="seconds")
    p.add_argument("--slow", type=float, required=True, help="percent below target; negative = percent above")
    p.add_argument("--hold", type=int, required=True, help="seconds outside the range before speaking")
    p.add_argument("--minutes", type=float, default=20)
    p.add_argument("--error", type=float, default=5.0, help="metres")
    o = p.parse_args()
    r = false_rate(o.kmh, o.window, o.slow, o.hold, o.minutes, o.error)
    print(f"{r:.0%} of steady walks would hear a needless cue", "(ok)" if r <= .05 else "(too tight)")
