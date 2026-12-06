# Rubik's Cube Solver for make.fun competition

Entry for `rubiks-cube-solver-01-run-20261206`.

## Files
- `main.ts`: Entry point that reads cube states and writes solutions
- `min2phase.js`: Two-phase solver (GPL-3.0 licensed)
- `LICENSE`: GPL-3.0 license text
- `NOTICE`: Attribution notice

## Algorithm
Uses min2phase two-phase solver with full pruning tables (`initFull()`).
Each cube first gets a depth-18 search with a 150,000-probe cap, which is
enough for most 16-18 move scrambles; cubes that find nothing fall back to
depth 19, 20, 21 and 22 at 30,000 probes each.
Every answer that came back at 18 moves then gets a depth-17 finishing
search with a 120,000-probe cap, cheapest first, so a shorter solution
replaces the 18 when the search finds one.

## Determinism
The search is controlled by probe count, not wall-clock time.
Two runs produce identical output byte-for-byte.

## Performance
- Practice set: 787,974 with 10/10 answered, 14.7 s of the 60 s wall
- Eight independently drawn 10-cube sets: mean 817,791, range 795,710-856,621,
  slowest set 14.7 s
- Memory: ~70 MB RSS (under the 512 MB limit)

## License
GNU General Public License v3.0 (GPL-3.0)
