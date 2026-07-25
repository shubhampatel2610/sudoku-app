export const APP_NAME = "Sudoku Master";
export const APP_TAGLINE = "Solve. Generate. Master.";

export const ROUTES = {
  PRACTICE: "/",
  SOLVER: "/solver",
};

export const NAV_LINKS = [
  { label: "Practice", href: ROUTES.PRACTICE },
  { label: "Solver", href: ROUTES.SOLVER },
];

export const PAGE_HEADERS = {
  PRACTICE: "Practice Sudoku",
  SOLVER: "Sudoku Solver",
};

export const EMPTY_CELL = ".";
export const BOARD_SIZE = 9;
export const BOX_SIZE = 3;

export const MESSAGES = {
  SOLVE_SUCCESS: "Sudoku Puzzle Solved Successfully!",
  SOLVE_FAIL: "No solution exists for this puzzle.",
  INVALID_INPUT: "Please enter numbers between 1 and 9 only.",
  GENERATE_NEW: "Sudoku Puzzle Generated.",
  SOLVER_HINT: "Fill in any numbers you know, then hit Solve.",
  PRACTICE_HINT: "Fill in the empty cells. Use Solve to check your work.",
};

export const TOAST_SUMMARY = {
  SOLVED: "Solved",
  NO_SOLUTION: "No Solution",
  NEW_PUZZLE: "New Puzzle",
}

export const DIFFICULTY_CLUES: Record<string, number> = {
  Easy: 36,
  Medium: 30,
  Hard: 24,
};

export const DIFFICULTY_LEVELS = Object.keys(DIFFICULTY_CLUES) as Array<
  keyof typeof DIFFICULTY_CLUES
>;

export const BTN_LABELS = {
  SOLVE: "Solve It",
  SOLVING: "Solving",
  SOLVED: "Solved",
  NEW_PUZZLE: "New Puzzle",
  CLEAR: "Clear Board",
}

export const PROGRESS_BAR_TEXTS = {
  HEADER: "Progress",
  CELLS_FILLED: "Cells Filled",
}