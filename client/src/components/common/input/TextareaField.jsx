import React from "react";

const TextareaField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 3,
  error,
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && <label className="text-sm font-medium">{label}</label>}

      <textarea
        rows={rows}
        value={value || ""}
        placeholder={placeholder}
        onChange={(e) => onChange(name, e.target.value)}
        className={`px-3 py-2 border bg-white rounded-md text-sm
          ${error ? "border-red-500" : "border-gray-300"}
        `}
      />

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default TextareaField;