import React, { useState } from "react";
import GlobleButton from "../../components/Globle_components/GlobleButton/GlobleButton";
import GlobleInputField from "../../components/Globle_components/GlobleInputField/GlobleInputField";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleforgotPass = (e) => {
    
    e.preventDefault();
    console.log("Email:", email);
    navigate("/otpinput")
   
  };

  return (
    <>
      <div className="flex justify-center items-center bg-[#fff] min-h-screen ">
        <div className="flex m-5 w-100 h-fit flex-col justify-center border-2 bg-[#fff] rounded-md shadow-2xl items-center">
          <div className="logo  m-6  w-15 h-15 mb-1">
            <img src={logo} alt="Login" />
          </div>
          

          <div>Forgot Password</div>

          <form className="h-50" onSubmit={handleforgotPass}>
            <GlobleInputField
              label="UserID"
              type="text"
              value={email}
              onchange={(e) => setEmail(e.target.value)}
              placeholder="Enter UserID"
              
            />
            
           
            <GlobleButton type="submit" name="Submit" classname="mb-0" />
            
          </form>
        </div>
      </div>
    </>
  );
}

export default ForgotPassword;
