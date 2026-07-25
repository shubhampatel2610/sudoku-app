"use client";

import { useState, useRef, useEffect } from "react";
import { Toast } from "primereact/toast";
import { SudokuBoard, CellValue, SolveStatus } from "@/types/sudoku.types";
import {
  generateSudokuPuzzle,
  solveSudoku,
  sudokuBoardToRawBoard,
  rawBoardToSudokuBoard,
  createEmptySudokuBoard,
} from "@/utils/helperFunctions";
import { MESSAGES, PAGE_HEADERS, TOAST_SUMMARY } from "@/utils/AppConstant";
import SudokuGrid from "@/components/common/SudokuGrid";
import PageHeader from "@/components/common/PageHeader";
import PracticeControls from "./_component/PracticeControls";
import DifficultySelector from "./_component/DifficultySelector";
import PuzzleStatsBar from "./_component/PuzzleStatsBar";

export default function PracticeComponent() {
  const [difficulty, setDifficulty] = useState<string>("Medium");
  const [board, setBoard] = useState<SudokuBoard>(createEmptySudokuBoard);
  const [status, setStatus] = useState<SolveStatus>("idle");
  const [mounted, setMounted] = useState(false);
  const toast = useRef<Toast>(null);

  useEffect(() => {
    setBoard(generateSudokuPuzzle("Medium"));
    setMounted(true);
  }, []);

  const handleCellChange = (row: number, col: number, value: CellValue) => {
    if (status === "solved") return; // board locked after solve
    setStatus("idle");
    setBoard((prev) => {
      const next = prev.map((r) => r.map((c) => ({ ...c })));
      // Guard: never allow editing prefilled cells
      if (next[row][col].isPrefilled) return prev;
      next[row][col].value = value;
      return next;
    });
  };

  const handleSolve = () => {
    setStatus("solving");
    setTimeout(() => {
      const raw = sudokuBoardToRawBoard(board);
      const solved = solveSudoku(raw);
      if (solved) {
        const solvedBoard = rawBoardToSudokuBoard(solved);
        // Restore isPrefilled flags
        const merged: SudokuBoard = solvedBoard.map((row, r) =>
          row.map((cell, c) => ({
            ...cell,
            isPrefilled: board[r][c].isPrefilled,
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

  const handleGenerateNew = (val?: string) => {
    const currentDifficulty: string = typeof val === "string" ? val : difficulty;

    setBoard(generateSudokuPuzzle(currentDifficulty));
    setStatus("idle");
    toast.current?.show({
      severity: "info",
      summary: TOAST_SUMMARY.NEW_PUZZLE,
      detail: `${currentDifficulty} ${MESSAGES.GENERATE_NEW}`,
      life: 2000,
    });
  };

  const handleDifficultyChange = (val: string) => {
    setDifficulty(val);
    handleGenerateNew(val);
  };

  if (!mounted) {
    return (
      <div className="page-container">
        <div style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.9rem" }}>
          Loading puzzle...
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <Toast ref={toast} position="top-right" />

      <PageHeader
        title={PAGE_HEADERS.PRACTICE}
        subtitle={MESSAGES.PRACTICE_HINT}
      />

      <div className="card flex flex-col items-center gap-0">
        {/* Difficulty selector top-right of card */}
        <div className="w-full flex justify-end mb-4">
          <DifficultySelector
            value={difficulty}
            onChange={handleDifficultyChange}
            disabled={status === "solving"}
          />
        </div>

        <SudokuGrid
          board={board}
          isSolved={status === "solved"}
          onCellChange={handleCellChange}
        />

        <PuzzleStatsBar board={board} />

        <PracticeControls
          status={status}
          onSolve={handleSolve}
          onGenerateNew={handleGenerateNew}
        />
      </div>
    </div>
  );
}
