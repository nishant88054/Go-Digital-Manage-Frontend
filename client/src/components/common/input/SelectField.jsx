import React from "react";

const SelectField = ({
  label,
  name,
  value,
  onChange,
  options = [],
  error,
  required,
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label} {required && "*"}
        </label>
      )}

      <select
        value={value || ""}
        onChange={(e) => onChange(name, e.target.value)}
        className={`px-3 py-2 border bg-white rounded-md text-sm outline-none
          ${error ? "border-red-500" : "border-gray-300"}
        `}
      >
        <option value="">Select</option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default SelectField;