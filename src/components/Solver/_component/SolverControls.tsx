"use client";

import { Button } from "primereact/button";
import { SolveStatus } from "@/types/sudoku.types";
import { BTN_LABELS } from "@/utils/AppConstant";

interface SolverControlsProps {
  status: SolveStatus;
  onSolve: () => void;
  onClear: () => void;
}

export default function SolverControls({
  status,
  onSolve,
  onClear,
}: SolverControlsProps) {
  const isSolving = status === "solving";
  const isSolved = status === "solved";

  return (
    <div className="flex flex-wrap justify-center gap-3 mt-6">
      <Button
        label={isSolving ? BTN_LABELS.SOLVING : isSolved ? BTN_LABELS.SOLVED : BTN_LABELS.SOLVE}
        icon={isSolving ? "pi pi-spin pi-spinner" : "pi pi-bolt"}
        className="btn-primary"
        onClick={onSolve}
        disabled={isSolving || isSolved}
      />
      <Button
        label={BTN_LABELS.CLEAR}
        icon="pi pi-refresh"
        className="btn-secondary"
        onClick={onClear}
        disabled={isSolving}
      />
    </div>
  );
}
