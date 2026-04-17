// src/pages/Login/Login.jsx

import React, { useEffect, useState } from "react"; // 1. Remove useEffect
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.svg";

// const Api = {
//   userlogin: "https://go-digital-manage.onrender.com/api/auth/login",
//   // userlogin: "http://localhost:5000/api/auth/login",
// };



const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Api = {
  userlogin: `${API_BASE_URL}/auth/login`,
};

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // 2. The useEffect hook that caused the flash has been removed.
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      // If a token exists, redirect the user immediately
      navigate("/navbar/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setPasswordError("");
    setLoginError("");

    if (password.length < 5) {
      setPasswordError("Password should be at least 6 characters long.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(Api.userlogin, {
        UserId: email,
        Password: password,
      });

      if (response.data) {
        const userData = response.data;
        if (userData.Status === "Active") {
          localStorage.setItem("authToken", userData.token);
          localStorage.setItem("UserName", userData.UserName);
          localStorage.setItem("userDepartment", userData.Department);
          navigate("/navbar");
        } else {
          setLoginError("Your account is not active. Please contact support.");
        }
      } else {
        setLoginError(response.data.message || "Invalid credentials.");
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setLoginError(error.response.data.message);
      } else {
        setLoginError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Welcome Section */}
      <div className="flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex flex-col justify-center items-center text-white p-8 sm:p-12 relative overflow-hidden order-2 md:order-1">
        <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-white/10 to-transparent transform skew-x-12"></div>
        <div className="w-80 h-auto">
          <img src={logo} alt="Company Logo" className="rounded-lg" />
        </div>
        <div className="text-center max-w-md z-10">
          <h1 className="text-4xl font-bold mb-4">Welcome to</h1>
          <h2 className="text-2xl font-semibold mb-6">Go Digital Manage</h2>
          <p className="text-blue-100 leading-relaxed">
            Streamline your workflow with our management platform.
          </p>
        </div>
        <div className="absolute bottom-8 flex space-x-2 z-10">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="w-6 h-2 bg-white/60 rounded-full"></div>
        </div>
      </div>
      {/* Login Form Section */}
      <div className="flex-1 flex flex-col justify-center items-center bg-white p-8 sm:p-12 order-1 md:order-2">
        <div className="w-full max-w-md">
          <span className="text-sm italic text-gray-600">
            For demonstration purposes, you can log in using: <br></br>
            ID: nishant <br></br>
            Password: p12345
          </span>
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">Sign In</h3>
            <p className="text-gray-600">Enter your credentials to continue</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User ID
              </label>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your User ID"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                  setLoginError("");
                }}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                required
              />
              {passwordError && (
                <p className="text-red-500 text-sm mt-2">{passwordError}</p>
              )}
            </div>
            {loginError && (
              <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg text-center font-medium">
                {loginError}
              </p>
            )}
            <div className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <Link
                to="/forgotpassword"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
            <div className="text-center pt-4">
              <span className="text-gray-600">Don't have an account? </span>
              <Link
                to="/Signup"
                className="text-blue-600 font-semibold hover:underline"
              >
                Sign Up
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
