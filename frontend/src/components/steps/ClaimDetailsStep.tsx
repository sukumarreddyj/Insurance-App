import React, { useState } from "react";

interface Props {
  data: any;
  onUpdate: (key: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}


export default function ClaimDetailsStep({ data, onUpdate, onNext, onBack }: Props) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors: Record<string, string> = {};
  if (!data.dateOfLoss) errors.dateOfLoss = "Required";
  if (!data.amountClaimed) errors.amountClaimed = "Required";
  else if (isNaN(Number(data.amountClaimed)) || Number(data.amountClaimed) <= 0)
    errors.amountClaimed = "Must be a valid amount";
  if (!data.description) errors.description = "Required";

  const canNext = Object.keys(errors).length === 0;

  const handleInput =
    (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      onUpdate(field, e.target.value);
      setTouched((t) => ({ ...t, [field]: true }));
    };

  return (
    <div>
      <h2 className="page-title">Claim Details</h2>

      <label>Date of Loss</label>
      <input type="date" value={data.dateOfLoss} onChange={handleInput("dateOfLoss")} />
      {touched.dateOfLoss && errors.dateOfLoss && (
        <div style={{ color: "red" }}>{errors.dateOfLoss}</div>
      )}

      <label>Amount Claimed (₹)</label>
      <input type="number" value={data.amountClaimed} onChange={handleInput("amountClaimed")} />
      {touched.amountClaimed && errors.amountClaimed && (
        <div style={{ color: "red" }}>{errors.amountClaimed}</div>
      )}

      <label>Description</label>
      <textarea
        value={data.description}
        onChange={handleInput("description")}
        rows={4}
        style={{ width: "100%", padding: "8px", borderRadius: "6px", border: "1px solid #aaa" }}
      />
      {touched.description && errors.description && (
        <div style={{ color: "red" }}>{errors.description}</div>
      )}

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
