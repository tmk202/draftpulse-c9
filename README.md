# DraftPulse C9 — LoL Fearless Draft & Macro Scouting Workbench

> Built for **Cloud9 × JetBrains: Sky's The Limit Hackathon 2026** — **Category 2 (LoL): Macro Scouting & Draft Management System** (`$6,000` 1st / `$2,000` 2nd + Bonus AI Workflow).

- **Live Demo (Zero-Backend GitHub Pages):** https://tmk202.github.io/draftpulse-c9/
- **License:** Apache-2.0

## What DraftPulse C9 Solves
Pro League of Legends coaching staffs preparing for Bo3/Bo5 **Fearless Draft** series routinely lose precious prep minutes tracking cross-game champion lockouts, role-pool pinches, and opponent macro tendencies across scattered spreadsheets. **DraftPulse C9** replaces spreadsheet chaos with a modular, zero-latency browser war room:

1. **Authentic 20-Step Bo3/Bo5 Fearless Draft Engine (`js/fearless-engine.js`):** Enforces full pro ban/pick order (`BB1–RB3` → `B1–R3` → `RB4–BB5` → `R4–R5`), permanently locks all 10 picked champions into the **Fearless Graveyard** across Games 2–5, and tracks live **S-Tier Role Pool Pressure** (`NORMAL` / `HIGH` / `CRITICAL PINCHED`).
2. **Real-Time AI Draft Assistant:** Computes Top-5 pick and ban recommendations at every step using role-gap inference, early flex-pick bonuses, counter-matchup matrices, AP/AD damage balance, primary-engage coverage, opponent priority denial, and Fearless pool-pinch detection.
3. **6-Axis Live Comp Evaluator:** Scores Blue vs. Red comps in real time across `Engage`, `Scaling`, `Early Tempo`, `Objectives`, `Side-Lane`, and `AP/AD Balance`.
4. **Opponent Macro Scouting Telemetry (`js/champions.js`):** Structured to mirror GRID Esports series telemetry (Blue/Red win rate, GD@14, Voidgrub & Drake control, signature priority picks, and actionable coaching notes) for FlyQuest, Team Liquid, T1, and Gen.G, plus coach prep notes and full **Series JSON Export**.

## Run Locally & Test
```bash
# Run unit tests (Node 20+)
node --test tests/fearless-engine.test.mjs

# Serve locally
python3 -m http.server 8080
```
