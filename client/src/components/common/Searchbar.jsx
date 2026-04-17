import React, { useState, useEffect } from "react";

const SearchBar = ({
  onChange,
  placeholder = "Search...",
  debounceTime = 500,
  defaultValue = "",
  trigger = "debounce", // "debounce" | "enter"
}) => {
  const [value, setValue] = useState(defaultValue);
  const [debouncedValue, setDebouncedValue] = useState(value);

  // 🔹 Debounce Mode
  useEffect(() => {
    if (trigger !== "debounce") return;

    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, debounceTime);

    return () => clearTimeout(timer);
  }, [value, debounceTime, trigger]);

  // 🔹 Trigger API
  useEffect(() => {
    if (trigger === "debounce") {
      onChange && onChange(debouncedValue);
    }
  }, [debouncedValue]);

  // 🔹 Enter Key Mode
  const handleKeyDown = (e) => {
    if (trigger === "enter" && e.key === "Enter") {
      onChange && onChange(value);
    }
  };

  // 🔹 Clear
  const handleClear = () => {
    setValue("");
    onChange && onChange("");
  };

  return (
    <div className="flex items-center w-full max-w-sm bg-white border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition">
      
      {/* Search Icon */}
      <svg
        className="w-4 h-4 text-gray-400 mr-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35m1.6-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>

      {/* Input */}
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-1 outline-none text-sm bg-transparent placeholder-gray-400"
      />

      {/* Clear Button */}
      {value && (
        <button
          onClick={handleClear}
          className="ml-2 text-gray-400 hover:text-gray-600 transition"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;