// GetStarted.js
import React from "react";
import { useNavigate } from "react-router-dom";

export const GetStarted = () => {
     const navigate = useNavigate()  
  return (
    <main className="getstarted-container">
      <div className="content">
        <h1>Welcome to Our Platform</h1>
        <p>
          Join us today and start exploring amazing features designed to make your experience seamless and enjoyable.
        </p>
        <button className="getstarted-button" onClick={() => navigate("/signup")}>
          Get Started
        </button>
      </div>
    </main>
  );
};
