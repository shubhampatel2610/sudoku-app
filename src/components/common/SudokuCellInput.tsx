"use client";

import { useRef } from "react";
import { InputText } from "primereact/inputtext";
import { CellValue } from "@/types/sudoku.types";
import { EMPTY_CELL } from "@/utils/AppConstant";

interface SudokuCellProps {
  value: CellValue;
  isPrefilled: boolean;
  isSolved: boolean;
  isSelected: boolean;
  row: number;
  col: number;
  onChange: (row: number, col: number, value: CellValue) => void;
  onSelect: (row: number, col: number) => void;
}

export default function SudokuCellInput({
  value,
  isPrefilled,
  isSolved,
  isSelected,
  row,
  col,
  onChange,
  onSelect,
}: SudokuCellProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const displayValue = value === EMPTY_CELL ? "" : value;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // Take only the last character typed
    const lastChar = raw.slice(-1);
    if (lastChar === "" || /^[1-9]$/.test(lastChar)) {
      onChange(row, col, lastChar === "" ? EMPTY_CELL : (lastChar as CellValue));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" || e.key === "Delete") {
      onChange(row, col, EMPTY_CELL);
    }
    // Arrow key navigation
    const move: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    if (move[e.key]) {
      e.preventDefault();
      const [dr, dc] = move[e.key];
      const nextRow = Math.max(0, Math.min(8, row + dr));
      const nextCol = Math.max(0, Math.min(8, col + dc));
      const nextCell = document.querySelector<HTMLInputElement>(
        `[data-cell="${nextRow}-${nextCol}"] input`
      );
      nextCell?.focus();
    }
  };

  const classNames = [
    "sudoku-cell",
    isPrefilled ? "prefilled" : "",
    isSelected && !isPrefilled ? "selected" : "",
    isSolved && !isPrefilled ? "solved-reveal" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classNames}
      data-cell={`${row}-${col}`}
      data-row={row}
      data-col={col}
      onClick={() => {
        if (!isPrefilled) {
          onSelect(row, col);
          inputRef.current?.focus();
        }
      }}
    >
      {isPrefilled ? (
        <span>{displayValue}</span>
      ) : (
        <InputText
          ref={inputRef}
          value={displayValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onFocus={() => onSelect(row, col)}
          maxLength={1}
          inputMode="numeric"
          data-cell={`${row}-${col}`}
          className="w-full h-full"
        />
      )}
    </div>
  );
}
