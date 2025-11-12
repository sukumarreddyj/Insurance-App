import React, { useState } from "react";

interface Props {
  data: any; 
  onUpdate: (key: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}


export default function PersonalDetailsStep({ data, onUpdate, onNext, onBack }: Props) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors: Record<string, string> = {};
  if (!data.policyNumber) errors.policyNumber = "Required";
  if (!data.claimantName) errors.claimantName = "Required";
  if (!data.claimantEmail) errors.claimantEmail = "Required";

  const canNext = Object.keys(errors).length === 0;

  const handleInput = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate(field, e.target.value);
    setTouched((t) => ({ ...t, [field]: true }));
  };

  return (
    <div>
      <label>Policy Number</label>
      <input value={data.policyNumber} onChange={handleInput("policyNumber")} />
      {touched.policyNumber && errors.policyNumber && <div style={{ color: "red" }}>{errors.policyNumber}</div>}

      <label>Full Name</label>
      <input value={data.claimantName} onChange={handleInput("claimantName")} />
      {touched.claimantName && errors.claimantName && <div style={{ color: "red" }}>{errors.claimantName}</div>}

      <label>Email</label>
      <input value={data.claimantEmail} onChange={handleInput("claimantEmail")} />
      {touched.claimantEmail && errors.claimantEmail && <div style={{ color: "red" }}>{errors.claimantEmail}</div>}

      <div style={{ marginTop: "12px" }}>
        <button className="secondary" onClick={onBack}>Back</button>
        <button
          className="primary"
          style={{ marginLeft: "10px" }}
          onClick={onNext}
          disabled={!canNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}
