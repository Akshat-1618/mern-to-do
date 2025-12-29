import React, { useState } from "react";
import "./Signin.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authActions } from "../../store";
import { toast } from "react-toastify";

const Signin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    email: "",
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
        `${process.env.REACT_APP_API_URL}/api/v1/signin`,
        inputs
      );

      sessionStorage.setItem("id", response.data.others._id);
      dispatch(authActions.login());

      toast.success("Signed in successfully 🎉");
      navigate("/todo");
    } catch (error) {
      if (error.response?.status === 401) {
        toast.error("Incorrect password ❌");
      } else if (error.response?.status === 404) {
        toast.error("Account not found. Please sign up.");
      } else {
        toast.error("Something went wrong. Try again.");
      }
    }
  };

  return (
    <div className="signin-page d-flex align-items-center justify-content-center">
      <div className="signin-card shadow-lg">
        <h2 className="text-center mb-4">Welcome Back 👋</h2>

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
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signin;
