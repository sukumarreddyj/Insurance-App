import React from "react";

interface Props {
  data: any;
  onEdit: (stepNumber: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ReviewStep({ data, onEdit, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="page-title">Review Your Claim</h2>

      <div className="card" style={{ marginBottom: "12px" }}>
        <h3>Personal Details</h3>
        <p><b>Policy Number:</b> {data.policyNumber}</p>
        <p><b>Name:</b> {data.claimantName}</p>
        <p><b>Email:</b> {data.claimantEmail}</p>
        <button className="secondary" onClick={() => onEdit(0)}>Edit</button>
      </div>

      <div className="card" style={{ marginBottom: "12px" }}>
        <h3>Claim Details</h3>
        <p><b>Date of Loss:</b> {data.dateOfLoss}</p>
        <p><b>Amount:</b> ₹{data.amountClaimed}</p>
        <p><b>Description:</b> {data.description}</p>
        <button className="secondary" onClick={() => onEdit(1)}>Edit</button>
      </div>

      <div className="card" style={{ marginBottom: "12px" }}>
        <h3>Files Uploaded</h3>
        {data.attachments.length > 0 ? (
          <ul>
            {data.attachments.map((file: File, index: number) => (
              <li key={index}>{file.name}</li>
            ))}
          </ul>
        ) : (
          <p>No files uploaded</p>
        )}
        <button className="secondary" onClick={() => onEdit(2)}>Edit</button>
      </div>

      <div style={{ marginTop: "16px" }}>
        <button className="secondary" onClick={onBack}>Back</button>
        <button className="primary" style={{ marginLeft: "10px" }} onClick={onNext}>
          Submit Claim
        </button>
      </div>
    </div>
  );
}
