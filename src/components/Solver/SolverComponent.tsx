"use client";

import { useState, useRef } from "react";
import { Toast } from "primereact/toast";
import { SudokuBoard, CellValue, SolveStatus } from "@/types/sudoku.types";
import {
  createEmptySudokuBoard,
  solveSudoku,
  sudokuBoardToRawBoard,
  rawBoardToSudokuBoard,
} from "@/utils/helperFunctions";
import { MESSAGES, PAGE_HEADERS, TOAST_SUMMARY } from "@/utils/AppConstant";
import SudokuGrid from "@/components/common/SudokuGrid";
import PageHeader from "@/components/common/PageHeader";
import SolverControls from "./_component/SolverControls";

export default function SolverComponent() {
  const [board, setBoard] = useState<SudokuBoard>(createEmptySudokuBoard);
  const [status, setStatus] = useState<SolveStatus>("idle");
  const toast = useRef<Toast>(null);

  const handleCellChange = (row: number, col: number, value: CellValue) => {
    if (status === "solved") return; // lock board after solve
    setStatus("idle");
    setBoard((prev) => {
      const next = prev.map((r) => r.map((c) => ({ ...c })));
      next[row][col].value = value;
      return next;
    });
  };

  const handleSolve = () => {
    setStatus("solving");
    // Defer to allow UI to update
    setTimeout(() => {
      const raw = sudokuBoardToRawBoard(board);
      const solved = solveSudoku(raw);
      if (solved) {
        // Preserve original user inputs as prefilled for display consistency
        const solvedBoard = rawBoardToSudokuBoard(solved);
        // Keep isPrefilled flags from original board
        const merged: SudokuBoard = solvedBoard.map((row, r) =>
          row.map((cell, c) => ({
            ...cell,
            isPrefilled: board[r][c].isPrefilled || board[r][c].value !== ".",
          }))
        );
        setBoard(merged);
        setStatus("solved");
        toast.current?.show({
          severity: "success",
          summary: TOAST_SUMMARY.SOLVED,
          detail: MESSAGES.SOLVE_SUCCESS,
          life: 3000,
        });
      } else {
        setStatus("unsolvable");
        toast.current?.show({
          severity: "error",
          summary: TOAST_SUMMARY.NO_SOLUTION,
          detail: MESSAGES.SOLVE_FAIL,
          life: 4000,
        });
      }
    }, 50);
  };

  const handleClear = () => {
    setBoard(createEmptySudokuBoard());
    setStatus("idle");
  };

  return (
    <div className="page-container animate-fade-in">
      <Toast ref={toast} position="top-right" />

      <PageHeader
        title={PAGE_HEADERS.SOLVER}
        subtitle={MESSAGES.SOLVER_HINT}
      />

      <div className="card flex flex-col items-center">
        <SudokuGrid
          board={board}
          isSolved={status === "solved"}
          onCellChange={handleCellChange}
        />

        <SolverControls
          status={status}
          onSolve={handleSolve}
          onClear={handleClear}
        />
      </div>
    </div>
  );
}
