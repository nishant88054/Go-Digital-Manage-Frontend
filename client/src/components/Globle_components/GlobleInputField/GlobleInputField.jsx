import React, { useState } from "react";

function GlobleInputField({
  label,
  classname,
  type,
  value,
  onchange,
  placeholder,
  error,
  onkeydown,
  onfocus,
  id
  
  
}) {

 
  return (
    <div className={` flex flex-col p-2 rounded-md m-2 max-w-80`}>
      <label className="text-[15px] font-medium">{label}</label>
      <input
        className={`${classname} m-1 rounded-md p-2 bg-white border-2 outline-none `}
        type={type}
        value={value}
        onChange={onchange}
        placeholder={placeholder}
        onKeyDown={onkeydown}
        onFocus={onfocus}
        id={id}
        required
      />

    {error  && <p className="text-red-600 text-[12px] mt-1">ⓘ  {error}</p>}
    </div>
  );
}

export default GlobleInputField;
