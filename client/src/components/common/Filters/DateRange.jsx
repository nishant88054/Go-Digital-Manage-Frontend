import React, { useState, useEffect } from "react";

const DateRange = ({ onChange, defaultValue = {} }) => {
  const [value, setValue] = useState({
    start: "",
    end: "",
    ...defaultValue,
  });

  const handleChange = (key, val) => {
    const updated = { ...value, [key]: val };
    setValue(updated);
  };

  useEffect(() => {
    onChange && onChange(value);
  }, [value]);

  return (
    <div className="flex items-center bg-white border border-gray-300 rounded-md px-3 py-1.5">
      <span className="mr-2 text-gray-500">📅</span>

      <input
        type="date"
        value={value.start}
        onChange={(e) => handleChange("start", e.target.value)}
        className="outline-none text-sm bg-transparent"
      />

      <span className="mx-2 text-gray-400">-</span>

      <input
        type="date"
        value={value.end}
        onChange={(e) => handleChange("end", e.target.value)}
        className="outline-none text-sm bg-transparent"
      />
    </div>
  );
};

export default DateRange;