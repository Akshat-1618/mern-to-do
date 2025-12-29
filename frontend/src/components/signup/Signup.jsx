import React, { useState } from "react";
import "./Signup.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    email: "",
    username: "",
    password: "",
  });

  const change = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/v1/register`,
        inputs
      );

      toast.success("Account created successfully 🎉");

      setInputs({ email: "", username: "", password: "" });
      navigate("/signin");
    } catch (error) {
      if (error.response?.status === 409) {
        toast.error("Email already in use 📧");
      } else {
        toast.error("Signup failed. Try again.");
      }
    }
  };

  return (
    <div className="signup-page d-flex align-items-center justify-content-center">
      <div className="signup-card shadow-lg">
        <h2 className="text-center mb-4">Create Your Account 🚀</h2>

        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="you@example.com"
              value={inputs.email}
              onChange={change}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              placeholder="your username"
              value={inputs.username}
              onChange={change}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="••••••••"
              value={inputs.password}
              onChange={change}
              required
            />
          </div>

          <button type="submit" className="btn btn-dark w-100">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
