// src/ForgotPassword.jsx
import React, { useState } from "react";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Call your backend or Firebase reset password API here
    console.log("Password reset link sent to:", email);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Forget Password</h2>
        <form onSubmit={handleSubmit}>
          <label className="block mb-2 text-gray-700">Enter your email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="w-full px-3 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Send Reset Link
          </button>
        </form>
             <a className=" text-black" style={{justifyItems:"center"}} href="Login">Back to login page</a>
      </div>
    </div>
  );
};

export default ForgetPassword;
