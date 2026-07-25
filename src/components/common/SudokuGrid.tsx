"use client";

import { useState } from "react";
import { SudokuBoard, CellValue } from "@/types/sudoku.types";
import SudokuCellInput from "./SudokuCellInput";

interface SudokuGridProps {
  board: SudokuBoard;
  isSolved: boolean;
  onCellChange: (row: number, col: number, value: CellValue) => void;
}

export default function SudokuGrid({ board, isSolved, onCellChange }: SudokuGridProps) {
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);

  return (
    <div className="sudoku-grid">
      {board.map((row, r) =>
        row.map((cell, c) => (
          <SudokuCellInput
            key={`${r}-${c}`}
            value={cell.value}
            isPrefilled={cell.isPrefilled}
            isSolved={isSolved && !cell.isPrefilled && cell.value !== "."}
            isSelected={
              selectedCell !== null &&
              selectedCell[0] === r &&
              selectedCell[1] === c
            }
            row={r}
            col={c}
            onChange={onCellChange}
            onSelect={(row, col) => setSelectedCell([row, col])}
          />
        ))
      )}
    </div>
  );
}
