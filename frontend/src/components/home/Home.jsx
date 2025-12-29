import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home d-flex align-items-center">
      <div className="container text-center">
        <h1 className="home-title mb-4">
          Organize your work <br />
          and life with your own to-do list
        </h1>

        <p className="home-text mx-auto mb-4">
          Stay focused, stay organized, and manage your daily tasks effortlessly.
          Create, update, and track your to-dos all in one place.
        </p>

        <button
          className="btn btn-dark btn-lg px-4"
          onClick={() => navigate("/todo")}
        >
          Make To-Do List
        </button>
      </div>
    </div>
  );
};

export default Home;
