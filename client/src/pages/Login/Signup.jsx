import React, { useState } from "react";
import axios from "axios"; // Make sure axios is installed
import { Link, useNavigate } from "react-router-dom"; // Make sure react-router-dom is installed
import logo from "../../assets/logo.svg";

// // --- Placeholder for API configuration ---
// const Api = {
//   usersignup: "https://go-digital-manage.onrender.com/api/auth/signup", 
// //    usersignup: "http://localhost:5000/api/auth/signup", 

// };
// // --- End of Placeholder ---

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Api = {
  usersignup: `${API_BASE_URL}/auth/signup`,
};

function Signup() {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [passwordError, setPasswordError] = useState("");
  const [signupError, setSignupError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // Reset previous errors
    setPasswordError("");
    setSignupError("");

    // --- Client-side validation ---
    if (!fname || !lname || !email || !password) {
        setSignupError("All fields are required.");
        return;
    }
    if (password.length < 5) {
      setPasswordError("Password should be at least 5 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      // --- This is the new API call logic ---

      // 1. Structure the data for the backend API
      const userData = {
        UserId: email, // Use email as the UserId
        UserName: `${fname} ${lname}`, // Combine first and last name
        Password: password,
        Status: "Active", // Required by the backend model
      };
      
      // 2. Make the actual API call to your server
      const response = await axios.post(Api.usersignup, userData);

      // 3. Handle the successful response
      if (response.data && response.data.token) {
        // On successful signup, navigate to the login page
        console.log("Signup successful:", response.data);
        navigate("/login");
      } else {
        // This case handles unexpected responses from the server
        setSignupError("Signup failed. Please try again.");
      }

    } catch (error) {
      // 4. Handle errors from the API (e.g., user already exists)
      console.error("Signup error:", error);
      const message = error.response?.data?.message || "An unexpected error occurred. Please try again later.";
      setSignupError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Left Side - Welcome Section (Consistent with Login) */}
      <div className="flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 flex flex-col justify-center items-center text-white p-8 sm:p-12 relative overflow-hidden order-2 md:order-1">
        <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-white/10 to-transparent transform skew-x-12"></div>
        <div className="absolute right-8 top-0 h-full w-24 bg-gradient-to-l from-white/5 to-transparent transform skew-x-12"></div>
        
         <div className="w-60 h-auto">
           <img src={logo} alt="Company Logo" className="rounded-lg" />
        </div>

        <div className="text-center max-w-md z-10">
          <h1 className="text-4xl font-bold mb-4">Join Our Platform</h1>
          <h2 className="text-2xl font-semibold mb-6">Go Digital Manage</h2>
          <p className="text-blue-100 leading-relaxed">
            Get started in seconds. Create your account to unlock powerful tools and streamline your workflow.
          </p>
        </div>

        <div className="absolute bottom-8 flex space-x-2 z-10">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <div className="w-6 h-2 bg-white/60 rounded-full"></div>
          <div className="w-2 h-2 bg-white/40 rounded-full animate-pulse delay-200"></div>
        </div>
      </div>

      {/* Right Side - Signup Form */}
      <div className="flex-1 flex flex-col justify-center items-center bg-white p-8 sm:p-12 order-1 md:order-2">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h3>
            <p className="text-gray-600">Fill in the details below to get started</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                        type="text" value={fname} onChange={(e) => setFname(e.target.value)}
                        placeholder="Nishant"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                        required
                    />
                </div>
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                        type="text" value={lname} onChange={(e) => setLname(e.target.value)}
                        placeholder="Patel"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                        required
                    />
                </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">User ID / Email</label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <input
                type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                required
              />
              {passwordError && (
                <p className="text-red-500 text-sm mt-2">{passwordError}</p>
              )}
            </div>
            
            {signupError && (
              <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg text-center font-medium">{signupError}</p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-transform duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100 mt-4"
            >
              {isLoading ? "Creating Account..." : "Sign Up"}
            </button>

            <div className="text-center pt-4">
              <span className="text-gray-600">Already have an account? </span>
              <Link to="/login" className="text-blue-600 hover:text-blue-500 font-semibold hover:underline">
                Sign In
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;

