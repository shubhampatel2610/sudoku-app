import { CellValue, RawBoard, SudokuBoard, SudokuCell } from "@/types/sudoku.types";
import { BOARD_SIZE, EMPTY_CELL, DIFFICULTY_CLUES } from "./AppConstant";

// ─── Backtracking solver (user's algorithm) ────────────────────────────────

export const solveSudoku = (board: RawBoard): RawBoard | null => {
  const copy: RawBoard = board.map((row) => [...row]);
  const solved = fillSudokuBoard(copy);
  return solved ? copy : null;
};

const fillSudokuBoard = (board: RawBoard): boolean => {
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col] === EMPTY_CELL) {
        for (let i = 1; i <= 9; i++) {
          const num = String(i) as CellValue;
          if (canPlace(board, row, col, num)) {
            board[row][col] = num;
            if (fillSudokuBoard(board)) {
              return true;
            } else {
              board[row][col] = EMPTY_CELL;
            }
          }
        }
        return false;
      }
    }
  }
  return true;
};

const canPlace = (
  board: RawBoard,
  row: number,
  col: number,
  target: CellValue
): boolean => {
  for (let i = 0; i < BOARD_SIZE; i++) {
    if (board[row][i] === target) return false;
    if (board[i][col] === target) return false;
    const boxRow = Math.floor(row / 3) * 3 + Math.floor(i / 3);
    const boxCol = Math.floor(col / 3) * 3 + (i % 3);
    if (board[boxRow][boxCol] === target) return false;
  }
  return true;
};

// ─── Board helpers ──────────────────────────────────────────────────────────

export const createEmptyRawBoard = (): RawBoard =>
  Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(EMPTY_CELL));

export const rawBoardToSudokuBoard = (
  raw: RawBoard,
  prefilledMask?: boolean[][]
): SudokuBoard =>
  raw.map((row, r) =>
    row.map((value, c) => ({
      value,
      isPrefilled: prefilledMask ? prefilledMask[r][c] : false,
    }))
  );

export const sudokuBoardToRawBoard = (board: SudokuBoard): RawBoard =>
  board.map((row) => row.map((cell) => cell.value));

export const createEmptySudokuBoard = (): SudokuBoard =>
  Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, (): SudokuCell => ({
      value: EMPTY_CELL,
      isPrefilled: false,
    }))
  );

// ─── Random puzzle generator ────────────────────────────────────────────────

const shuffleArray = <T>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const generateSolvedBoard = (): RawBoard | null => {
  const board = createEmptyRawBoard();
  const fillRandom = (b: RawBoard): boolean => {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        if (b[row][col] === EMPTY_CELL) {
          const nums = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]);
          for (const n of nums) {
            const num = String(n) as CellValue;
            if (canPlace(b, row, col, num)) {
              b[row][col] = num;
              if (fillRandom(b)) return true;
              b[row][col] = EMPTY_CELL;
            }
          }
          return false;
        }
      }
    }
    return true;
  };
  return fillRandom(board) ? board : null;
};

export const generateSudokuPuzzle = (
  difficulty: string = "Medium"
): SudokuBoard => {
  const solved = generateSolvedBoard();
  if (!solved) return createEmptySudokuBoard();

  const clues = DIFFICULTY_CLUES[difficulty] ?? 30;
  const totalCells = BOARD_SIZE * BOARD_SIZE;
  const toRemove = totalCells - clues;

  const puzzle: RawBoard = solved.map((row) => [...row]);
  const positions = shuffleArray(
    Array.from({ length: totalCells }, (_, i) => i)
  );

  let removed = 0;
  for (const pos of positions) {
    if (removed >= toRemove) break;
    const row = Math.floor(pos / BOARD_SIZE);
    const col = pos % BOARD_SIZE;
    puzzle[row][col] = EMPTY_CELL;
    removed++;
  }

  const prefilledMask = puzzle.map((row) =>
    row.map((cell) => cell !== EMPTY_CELL)
  );

  return rawBoardToSudokuBoard(puzzle, prefilledMask);
};

// ─── Validation ─────────────────────────────────────────────────────────────

export const isValidCellInput = (value: string): boolean =>
  value === "" || /^[1-9]$/.test(value);

export const isBoardFilled = (board: SudokuBoard): boolean =>
  board.every((row) => row.every((cell) => cell.value !== EMPTY_CELL));

export const getBoxIndex = (row: number, col: number): number =>
  Math.floor(row / 3) * 3 + Math.floor(col / 3);
