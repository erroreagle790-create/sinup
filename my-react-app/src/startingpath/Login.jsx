import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const Login = () => {
    const navigate = useNavigate()  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
  const response = await fetch("http://localhost:3000/user/login",{
    method:"POST",
    headers:{
      "Content-Type": "application/json"
    },
    body:JSON.stringify(formData)
  })
  const respon = await response.json()
  
  if (response.ok) {
    toast.success(respon.message)
    navigate("/home")
  }else{
      toast.error(respon.error) 
  }
};

  return (
    <main className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit" className="login-button">Login</button>
      </form>
    </main>
  );
};
