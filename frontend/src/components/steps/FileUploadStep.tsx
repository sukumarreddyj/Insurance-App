import React from "react";

interface Props {
  files: File[];
  onAddFiles: (files: File[]) => void;
  onRemove: (index: number) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function FileUploadStep({ files, onAddFiles, onRemove, onNext, onBack }: Props) {
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files);
    onAddFiles(newFiles);
  };

  return (
    <div>
      <h2 className="page-title">Upload Supporting Documents</h2>

      <p>Select photos, PDFs, or screenshots of your claim documents.</p>

      <input
        type="file"
        multiple
        onChange={handleFileChange}
        style={{ marginTop: "10px", marginBottom: "12px" }}
      />

      {files.length > 0 && (
        <div style={{ marginTop: "10px" }}>
          <h4>Selected Files:</h4>
          <ul style={{ paddingLeft: "18px" }}>
            {files.map((file, index) => (
              <li key={index} style={{ marginBottom: "6px" }}>
                {file.name}
                <button
                  style={{
                    marginLeft: "8px",
                    background: "red",
                    color: "white",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onClick={() => onRemove(index)}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ marginTop: "16px" }}>
        <button className="secondary" onClick={onBack}>Back</button>
        <button
          className="primary"
          style={{ marginLeft: "10px" }}
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
}
