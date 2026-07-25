# Sudoku Master

A Sudoku web app built with Next.js 14, TypeScript, TailwindCSS, and PrimeReact. It has two modes: generate and practice puzzles by difficulty, or type in any 9×9 puzzle and have it solved instantly.

## Features

- **Practice Mode** (`/`) — Generates a random, always-solvable puzzle at a chosen difficulty (Easy / Medium / Hard). Prefilled clue cells are locked; a live progress bar tracks how many of your own cells are filled in. "Solve It" checks/completes the board; "New Puzzle" regenerates at the selected difficulty.
- **Solver Mode** (`/solver`) — Start from a blank 9×9 grid, type in any known digits, and hit "Solve It" to fill in the rest. "Clear Board" resets the grid.
- **Keyboard-friendly grid** — Arrow keys move focus between cells, Backspace/Delete clears a cell, only digits 1–9 are accepted.
- **Toast feedback** — success/error/info notifications for solved, unsolvable, and new-puzzle events.

## How it works behind the scenes

Both solving and generation are powered by a single recursive **backtracking algorithm**:

- **Solving** — scan the board for the first empty cell, try digits 1–9 in order, and for each candidate check whether it conflicts with the same row, column, or 3×3 box. If it doesn't conflict, place it and recurse into the next empty cell. If a placement leads to a dead end (no valid digit fits some later cell), undo it ("backtrack") and try the next candidate. This is a brute-force depth-first search with constraint checking, guaranteed to find a solution if one exists.
- **Generating a puzzle** — run the same backtracking fill on an empty board, but shuffle the digit order (1–9) at each step so a different valid, fully-solved board is produced each time. Then, based on the chosen difficulty, cells are removed at random down to a target clue count (Easy: 36 clues, Medium: 30, Hard: 24, out of 81 total cells). The remaining cells are locked as clues; the removed ones become the editable puzzle for the player.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — this loads Practice Mode by default. Visit `/solver` for Solver Mode.

### Other scripts

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run Next.js/ESLint checks
```
