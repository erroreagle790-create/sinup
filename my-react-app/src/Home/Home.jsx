import React from "react";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <main className="home-container">
      <h1 className="home-title">Welcome to the Home Page</h1>
      <div className="button-group">
        <button className="home-button" onClick={() => navigate("/login")}>
          Login
        </button>
        <button className="home-button" onClick={() => navigate("/signup")}>
          Signup
        </button>
      </div>
    </main>
  );
};
