import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { authActions } from "../../store";

const Navbar = () => {
  const isLoggedIn = useSelector((state) => state.isLoggedIn);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    sessionStorage.removeItem("id");
    dispatch(authActions.logout());
    navigate("/signin");
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand brand-text" to="/">
          TO<span>DO</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3 nav-mobile">
            <li className="nav-item">
              <Link className="nav-link nav-link-custom" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-link-custom" to="/todo">
                To-Do
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-link-custom" to="/about">
                About
              </Link>
            </li>

            {!isLoggedIn && (
              <>
                <li className="nav-item">
                  <Link
                    className="btn btn-outline-dark btn-sm px-3"
                    to="/signin"
                  >
                    Sign In
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="btn btn-dark btn-sm px-3" to="/signup">
                    Sign Up
                  </Link>
                </li>
              </>
            )}

            {isLoggedIn && (
              <li className="nav-item">
                <button className="btn btn-danger btn-sm px-3" onClick={logout}>
                  Log Out
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
