// Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const Signup = () => {
const navigate = useNavigate()    
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    lastName:"",
    phoneNumber:"",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
  const response = await fetch("http://localhost:3000/user/sinup",{
    method:"POST",
    headers:{
      "Content-Type": "application/json"
    },
    body:JSON.stringify(formData)
  })
  const respon = await response.json()
  
  if (response.ok) {
    toast.success(respon.message)
    navigate("/login")
  }else{
      toast.error(respon.error) 
  }
};

  
  return (
    <main className="signup-container">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>
        <label htmlFor="name">First Name</label>
        <input
          type="text"
          id="name"
          name="firstName"
          placeholder="Enter your first name"
          value={formData.firstName}
          onChange={handleChange}
          required
        />
             <label htmlFor="lastName">Lastname</label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          placeholder="Enter your Last name"
          value={formData.lastName}
          onChange={handleChange}
          required
        />
             <label htmlFor="password">Phone No.</label>
        <input
          type="number"
          id="Phone No"
          name="phoneNumber"
          placeholder="Enter your password"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
        />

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

        <button type="submit" className="signup-button">Sign Up</button>
      </form>
    </main>
  );
};
