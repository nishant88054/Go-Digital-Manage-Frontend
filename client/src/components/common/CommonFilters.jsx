import React, { useState } from "react";
import DateRange from "./Filters/DateRange";
import Dropdown from "./Filters/DropDown";

const CommonFilters = ({ config = [], onChange }) => {
  const [filters, setFilters] = useState({});

  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value };
    setFilters(updated);

    onChange && onChange(updated); // 🔥 API trigger
  };

  const renderFilter = (item) => {
    switch (item.type) {
      case "dateRange":
        return (
          <DateRange
            onChange={(val) => handleFilterChange(item.key, val)}
          />
        );

      case "select":
        return (
          <Dropdown
            options={item.options}
            placeholder={item.placeholder}
            onChange={(val) => handleFilterChange(item.key, val)}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-wrap bg-purple-100 gap-3">
      {config.map((item) => (
        <div key={item.key}>{renderFilter(item)}</div>
      ))}
    </div>
  );
};

export default CommonFilters;