import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import "./LogoUpload.css";

function LogoUpload({ section }) {
  const [logo, setLogo] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setLogo(reader.result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".svg", ".webp"] },
    maxFiles: 1,
    multiple: false,
  });

  const handleRemove = (e) => {
    e.stopPropagation();
    setLogo(null);
  };

  if (logo) {
    return (
      <div className="logoContainer">
        <img src={logo} alt={`${section} logo`} className="logoPreview" />
        <button className="removeLogo" onClick={handleRemove}>
          Remove
        </button>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`dropzone ${isDragActive ? "dropzoneActive" : ""}`}
    >
      <input {...getInputProps()} />
      {isDragActive ? (
        <p>Drop the logo here...</p>
      ) : (
        <p>Drag & drop a logo here, or click to select</p>
      )}
    </div>
  );
}

export default LogoUpload;
