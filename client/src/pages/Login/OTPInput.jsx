import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import GlobleButton from "../../components/Globle_components/GlobleButton/GlobleButton";
import logo from "../../assets/logo.svg";

const OTPInput = () => {
  const inputs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (/^\d?$/.test(value)) {
      e.target.value = value;
      if (value && index < 5) {
        inputs.current[index + 1].focus();
      }
    }
  };
  
 const handleLogin = (e) => {
  e.preventDefault();

  // Combine all input values into one OTP string
  const otp = inputs.current.map(input => input?.value).join('');

  console.log("OTP:", otp);

  // Optional: Validate length
  if (otp.length !== 6) {
    alert("Please enter all 6 digits of the OTP");
    return;
  }

  // Proceed to next step
  navigate("/login");
};


  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputs.current[index - 1].focus();
    }
  };

  return (
    <div className="flex justify-center items-center bg-[#fff] min-h-screen ">
      <div className="flex m-5 w-100 h-fit flex-col justify-center border-2 bg-[#fff] rounded-md shadow-2xl items-center">
        <div className="logo  m-6  w-15 h-15 mb-1">
          <img src={logo} alt="Login" />
        </div>
        

        <div>Enter OTP</div>

        <form className="h-50" onSubmit={handleLogin}>
          <div className="flex justify-center items-center space-x-2 m-5">
            {[...Array(6)].map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                className="w-10 h-10 text-center text-xl border-2 bg-[#fff] border-gray-300 rounded focus:outline-none focus:border-blue-500"
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                ref={(el) => (inputs.current[index] = el)}
              />
            ))}
          </div>

          
            <GlobleButton type="submit" name="Verify" classname="mb-0" />
          
        </form>
      </div>
    </div>
  );
};

export default OTPInput;
