import React from "react";

const BaseInput = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  className = "",
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      
      {/* Label */}
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Input */}
      <input
        type={type}
        name={name}
        value={value || ""}
        onChange={(e) => onChange(name, e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={`px-3 py-2 border border-black border-4 rounded-md text-sm bg-white outline-none transition
          ${error ? "border-red-500" : "border-gray-300"}
          focus:ring-2 focus:ring-blue-400
          ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}
          ${className}
        `}
      />

      {/* Error */}
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default BaseInput;


{/* <BaseInput type="email" />
<BaseInput type="number" />
<BaseInput type="password" /> */}