import React, { useRef, useState } from "react";
import axios from "axios";
import "./UploadForm.css";

function UploadForm({
  onLoadStart,
  onComplete,
  onError,
  isLoading,
  apiUrl,
}) {
  const fileInputRef = useRef(null);

  const [cleaningOptions, setCleaningOptions] = useState({
    missingValues: true,
    duplicates: true,
    outliers: true,
  });

  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploaded, setIsUploaded] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");

  // File selection only
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setSelectedFile(file);
    setIsUploaded(true);
  };

  // Actual cleaning process
  const handleCleanData = async () => {
    if (!selectedFile) return;

    const formData = new FormData();

    formData.append("csvFile", selectedFile);

    formData.append(
      "missingValues",
      cleaningOptions.missingValues
    );

    formData.append(
      "duplicates",
      cleaningOptions.duplicates
    );

    formData.append(
      "outliers",
      cleaningOptions.outliers
    );

    onLoadStart();
    setLoadingStep("Uploading dataset...");

    try {setTimeout(() => {
  setLoadingStep("Cleaning missing values...");
}, 800);

setTimeout(() => {
  setLoadingStep("Removing duplicates...");
}, 1600);

setTimeout(() => {
  setLoadingStep("Detecting outliers...");
}, 2400);

setTimeout(() => {
  setLoadingStep("Generating analytics...");
}, 3200);

setTimeout(() => {
  setLoadingStep("Preparing dashboard...");
}, 4000);
      const response = await axios.post(
        `${apiUrl}/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      onComplete(response.data);
    } catch (error) {
      const errorMsg =
        error.response?.data?.error ||
        "Upload failed. Check backend.";

      onError(errorMsg);
    }
  };

  return (
    <div className="upload-form">

      {/* Cleaning Options */}
      <div className="cleaning-options">
        <h4>Select Cleaning Options</h4>

        <label>
          <input
            type="checkbox"
            checked={cleaningOptions.missingValues}
            onChange={() =>
              setCleaningOptions({
                ...cleaningOptions,
                missingValues:
                  !cleaningOptions.missingValues,
              })
            }
          />
          Clean Missing Values
        </label>

        <label>
          <input
            type="checkbox"
            checked={cleaningOptions.duplicates}
            onChange={() =>
              setCleaningOptions({
                ...cleaningOptions,
                duplicates:
                  !cleaningOptions.duplicates,
              })
            }
          />
          Remove Duplicates
        </label>

        <label>
          <input
            type="checkbox"
            checked={cleaningOptions.outliers}
            onChange={() =>
              setCleaningOptions({
                ...cleaningOptions,
                outliers:
                  !cleaningOptions.outliers,
              })
            }
          />
          Handle Outliers
        </label>
      </div>

      {/* Upload Box */}
      <div
        className="upload-form__dropzone"
        onClick={() => fileInputRef.current.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".csv"
          className="upload-form__input"
        />

        {isLoading ? (
          <div className="upload-form__prompt">
            <div className="upload-form__spinner"></div>

            <p className="upload-form__prompt-text mt-3">
                {loadingStep || "Processing Data..."}
            </p>

            <p className="upload-form__prompt-hint">
              Cleansing records, inferring types,
              detecting outliers.
            </p>
          </div>
        ) : (
          <div className="upload-form__prompt">
            <div className="upload-form__prompt-icon">
              📁
            </div>

            <p className="upload-form__prompt-text">
  Drag & Drop CSV Here
</p>

<p className="upload-form__browse">
  or click to browse files
</p>

            <p className="upload-form__prompt-hint">
              Max file size 50MB
            </p>

            {selectedFile && (
              <p className="uploaded-file-name">
                Selected File: {selectedFile.name}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Clean Button */}
      {isUploaded && !isLoading && (
        <button
          className="clean-btn"
          onClick={handleCleanData}
        >
          ✨ Clean Data
        </button>
      )}
    </div>
  );
}

export default UploadForm;