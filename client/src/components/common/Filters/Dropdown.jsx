import React, { useState, useEffect } from "react";

const Dropdown = ({
  options = [],
  onChange,
  defaultValue = "",
  placeholder = "All",
}) => {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    onChange && onChange(value);
  }, [value]);

  return (
    <div className="flex items-center bg-white border border-gray-300 rounded-md px-3 py-1.5">
      <span className="mr-2 text-gray-500">🔽</span>

      <select
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="outline-none text-sm bg-transparent cursor-pointer"
      >
        <option value="">{placeholder}</option>

        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;