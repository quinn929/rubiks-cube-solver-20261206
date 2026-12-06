# Rubik's Cube Solver for make.fun competition

Entry for `rubiks-cube-solver-01-run-20261206`.

## Files
- `main.ts`: Entry point that reads cube states and writes solutions
- `min2phase.js`: Two-phase solver (GPL-3.0 licensed)
- `LICENSE`: GPL-3.0 license text
- `NOTICE`: Attribution notice

## Algorithm
Uses min2phase two-phase solver with full pruning tables (`initFull()`) and a 450,000 total probe budget.
Distributes probes evenly across 10 instances (minimum 30,000 per instance).
First attempts 19-move solutions, falls back to 21 moves if needed.
Then tries one shorter search (2,000-probe cap) on instances still at 19 moves, and finally spends a 250,000-probe depth-18 search on the stuck instance with the fewest probes (the cheapest phase-1 structure).

## Determinism
The search is controlled by probe count, not wall-clock time.
Two runs produce identical output byte-for-byte.

## Performance
- Total time: ~4 seconds on an Apple M4; ~33.5 seconds on a Colab Node 22 CPU (Xeon 2.2 GHz)
- Memory: ~68 MB RSS (under 512 MB limit)
- Score on practice set: 794,452 (vs baseline 585,405)

## License
GNU General Public License v3.0 (GPL-3.0)
