import React, { useState } from 'react';

export default function ImageUpload({ onChange, label = 'Upload Image' }) {
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      onChange(file);
    }
  };

  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input type="file" accept="image/*" className="form-control" onChange={handleChange} />
      {preview && <img src={preview} alt="preview" className="mt-2 rounded" style={{ maxHeight: 150 }} />}
    </div>
  );
}
