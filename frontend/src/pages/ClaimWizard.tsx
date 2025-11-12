import React, { useState } from "react";
import StepIndicator from "../components/StepIndicator";
import PersonalDetailsStep from "../components/steps/PersonalDetailsStep";
import ClaimDetailsStep from "../components/steps/ClaimDetailsStep";
import FileUploadStep from "../components/steps/FileUploadStep";
import ReviewStep from "../components/steps/ReviewStep";
import { useNavigate } from "react-router-dom";

interface ClaimForm {
  policyNumber: string;
  claimantName: string;
  claimantEmail: string;
  dateOfLoss: string;
  amountClaimed: string;
  description: string;
  attachments: File[];
}


const steps = ["Personal", "Claim", "Files", "Review", "Submit"];

export default function ClaimWizard() {
  const [step, setStep] = useState(0);
 const [form, setForm] = useState<ClaimForm>({
  policyNumber: "",
  claimantName: "",
  claimantEmail: "",
  dateOfLoss: "",
  amountClaimed: "",
  description: "",
  attachments: []
});

  const navigate = useNavigate();
  const update = (key: keyof ClaimForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };
  const addFiles = (newFiles: File[]) => {
  setForm(prev => ({
    ...prev,
    attachments: [...prev.attachments, ...newFiles]
  }));
  };

  const removeFile = (index: number) => {
  setForm(prev => ({
    ...prev,
    attachments: prev.attachments.filter((_, i) => i !== index)
  }));
  };
  
  const submitClaim = async () => {
  const claimPayload = {
    policyNumber: form.policyNumber,
    claimantName: form.claimantName,
    claimantEmail: form.claimantEmail,
    dateOfLoss: form.dateOfLoss,
    amountClaimed: Number(form.amountClaimed),
    description: form.description
    // Note: files handled later
  };

  try {
    const res = await fetch("http://localhost:8080/api/claims", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(claimPayload)
    });

    if (!res.ok) {
      alert("Error submitting claim. Try again.");
      return;
    }

    const saved = await res.json();

    console.log("Claim saved:", saved);

    // (Optional) save last claim to local storage
    localStorage.setItem("lastClaim", JSON.stringify(saved));

    navigate("/claims/success");
  } catch (error) {
    alert("Server not reachable");
  }
};



  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);

  return (
    <div className="card">
      <h1 className="page-title">New Claim</h1>

      <StepIndicator steps={steps} current={step} />

      {step === 0 && (
  <PersonalDetailsStep
    data={form}
    onUpdate={update}
    onNext={next}
    onBack={back}
  />
)}

{step === 1 && (
  <ClaimDetailsStep
    data={form}
    onUpdate={update}
    onNext={next}
    onBack={back}
  />
)}

{step === 2 && (
  <FileUploadStep
    files={form.attachments}
    onAddFiles={addFiles}
    onRemove={removeFile}
    onNext={next}
    onBack={back}
  />
)}

{step === 3 && (
  <ReviewStep
    data={form}
    onEdit={(stepNum) => setStep(stepNum)}
    onNext={next}
    onBack={back}
  />
)}

{step === 4 && (
  <div className="card">
    <h2 className="page-title">Submit Claim</h2>
    <p>Your claim is ready to be submitted.</p>

    <p style={{ marginTop: "6px" }}>
      Click below to submit your claim.
    </p>

    <div style={{ marginTop: "16px" }}>
      <button className="secondary" onClick={back}>Back</button>
      <button
        className="primary"
        style={{ marginLeft: "10px" }}
        onClick={submitClaim}
      >
        Submit
      </button>
    </div>
  </div>
)}



    </div>
  );
}
