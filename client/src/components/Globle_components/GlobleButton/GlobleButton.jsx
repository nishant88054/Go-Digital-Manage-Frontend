import React from "react";

function GlobleButton({ classname, name, type }) {
  return (
    <div>
      <button
        type={type}
        className={`${classname} flex justify-center items-center m-2 my-5 p-1 bg-[#025c42] w-80 h-10 text-white cursor-pointer 
        rounded-md `}
      >
        {name}
      </button>
    </div>
  );
}
export default GlobleButton;
