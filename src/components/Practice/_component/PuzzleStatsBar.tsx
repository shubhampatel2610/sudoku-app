import { SudokuBoard } from "@/types/sudoku.types";
import { EMPTY_CELL, PROGRESS_BAR_TEXTS } from "@/utils/AppConstant";

interface PuzzleStatsBarProps {
  board: SudokuBoard;
}

export default function PuzzleStatsBar({ board }: PuzzleStatsBarProps) {
  const totalEmpty = board
    .flat()
    .filter((c) => !c.isPrefilled).length;

  const filledByUser = board
    .flat()
    .filter((c) => !c.isPrefilled && c.value !== EMPTY_CELL).length;

  const percent =
    totalEmpty === 0 ? 100 : Math.round((filledByUser / totalEmpty) * 100);

  return (
    <div className="mt-5 w-full max-w-[468px]">
      <div className="flex items-center justify-between mb-1 text-[0.75rem] font-mono text-secondary">
        <span>{PROGRESS_BAR_TEXTS.HEADER}</span>
        <span className="text-accent">
          {filledByUser} / {totalEmpty} {PROGRESS_BAR_TEXTS.CELLS_FILLED}
        </span>
      </div>
      <div className="h-1 bg-cell rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            percent === 100
              ? "bg-solved"
              : "bg-gradient-to-r from-[var(--accent-secondary)] to-[var(--accent-primary)]"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
