import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

function LogoDropzone({ value, onChange }) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => onChange(reader.result);
      reader.readAsDataURL(file);
    },
    [onChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/*": [] },
    maxFiles: 1,
  });

  return (
    <div
      {...getRootProps()}
      className={`dropzone${isDragActive ? " dropzone-active" : ""}`}
    >
      <input {...getInputProps()} />
      {value ? (
        <div className="dropzone-preview">
          <img src={value} alt="logo preview" className="logo-img" />
          <p className="dropzone-hint">Click or drag to replace</p>
        </div>
      ) : (
        <div className="dropzone-empty">
          <span className="logo-empty-badge">No Logo</span>
          <p className="dropzone-hint">
            {isDragActive
              ? "Drop image here…"
              : "Drag & drop a logo, or click to upload"}
          </p>
        </div>
      )}
    </div>
  );
}

export default LogoDropzone;
