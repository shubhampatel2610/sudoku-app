export type CellValue = string; // '1'-'9' or '.' for empty

export interface SudokuCell {
  value: CellValue;
  isPrefilled: boolean; // for practice mode — user cannot edit prefilled cells
}

export type SudokuBoard = SudokuCell[][];

export type RawBoard = CellValue[][]; // plain 9x9 of strings

export type SolveStatus = "idle" | "solving" | "solved" | "unsolvable";
