import React from "react";

interface Props {
  steps: string[];
  current: number;
}

export default function StepIndicator({ steps, current }: Props) {
  return (
    <div className="step-indicator">
      {steps.map((label, idx) => (
        <div className={`step ${idx === current ? "active" : idx < current ? "done" : ""}`} key={label}>
          <div className="step-circle">{idx + 1}</div>
          <span style={{ marginLeft: "6px" }}>{label}</span>
          {idx < steps.length - 1 && <div className="step-line"></div>}
        </div>
      ))}
    </div>
  );
}
