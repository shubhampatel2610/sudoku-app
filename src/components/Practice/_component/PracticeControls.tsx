"use client";

import { Button } from "primereact/button";
import { SolveStatus } from "@/types/sudoku.types";
import { BTN_LABELS } from "@/utils/AppConstant";

interface PracticeControlsProps {
  status: SolveStatus;
  onSolve: () => void;
  onGenerateNew: () => void;
}

export default function PracticeControls({
  status,
  onSolve,
  onGenerateNew,
}: PracticeControlsProps) {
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
        label={BTN_LABELS.NEW_PUZZLE}
        icon="pi pi-plus-circle"
        className="btn-secondary"
        onClick={onGenerateNew}
        disabled={isSolving}
      />
    </div>
  );
}
