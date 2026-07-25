"use client";

import { Dropdown } from "primereact/dropdown";
import { DIFFICULTY_LEVELS } from "@/utils/AppConstant";

interface DifficultySelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function DifficultySelector({
  value,
  onChange,
  disabled,
}: DifficultySelectorProps) {
  const options = DIFFICULTY_LEVELS.map((d) => ({ label: d, value: d }));

  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[0.8rem] text-secondary uppercase tracking-[0.06em]">
        Difficulty
      </span>
      <Dropdown
        value={value}
        options={options}
        onChange={(e) => onChange(e.value)}
        disabled={disabled}
        className="min-w-[130px]"
      />
    </div>
  );
}
