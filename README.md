# Sudoku Master

A production-ready Sudoku app built with Next.js 14, TailwindCSS, and PrimeReact.

## Features

- **Practice Mode** (default `/`) — Random puzzle generator with difficulty levels (Easy / Medium / Hard). Prefilled cells are locked. Progress bar tracks completion.
- **Solver Mode** (`/solver`) — Blank 9×9 grid where you enter known numbers and hit "Solve It" to find the solution instantly.
- Backtracking algorithm (your exact code) powers all solving.
- Arrow key navigation across the grid.
- Animated cell reveals on solve.
- Toast notifications for feedback.

## Tech Stack

- **Next.js 14** (App Router)
- **TailwindCSS** for utility classes
- **PrimeReact** for all UI components (Button, InputText, Dropdown, Toast)
- **TypeScript** throughout

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with PrimeReactProvider + NavBar
│   ├── globals.css         # Design tokens, PrimeReact overrides, Sudoku grid styles
│   ├── page.tsx            # → PracticeComponent (default route)
│   └── solver/page.tsx     # → SolverComponent
├── components/
│   ├── common/
│   │   ├── NavBar.tsx           # Sticky nav with active state
│   │   ├── PageHeader.tsx       # Reusable page title/subtitle/badge
│   │   ├── StatusBanner.tsx     # Solve status indicator
│   │   ├── SudokuGrid.tsx       # 9×9 grid renderer
│   │   └── SudokuCellInput.tsx  # Single editable/readonly cell
│   ├── Solver/
│   │   ├── SolverComponent.tsx
│   │   └── _component/SolverControls.tsx
│   └── Practice/
│       ├── PracticeComponent.tsx
│       └── _component/
│           ├── DifficultySelector.tsx
│           ├── PracticeControls.tsx
│           └── PuzzleStatsBar.tsx
├── types/sudoku.types.ts   # CellValue, SudokuCell, SudokuBoard, SolveStatus
└── utils/
    ├── AppConstant.ts      # All strings and constants centralized
    └── helperFunctions.ts  # Backtracking solver + puzzle generator
```
