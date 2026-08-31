
import React from "react";

const NavbarCom = () => {
    function handleclick(){
        localStorage.removeItem("isLoggedin")
    }
  return (
    <>
      <style>{`

        .navbar {
          height: 60px;

          background-color: #007bff;

          display: flex;
          align-items: center;
          justify-content: space-between;

          padding: 0 25px;

          color: white;

          position: fixed;
          top: 0;
          left: 230px;
          right: 0;

          z-index: 1000;
        }

        .navbar-title {
          font-size: 22px;
          font-weight: bold;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .username {
          font-size: 15px;
        }

        .logout-btn {
          background-color: white;
          color: #007bff;

          border: none;
          border-radius: 5px;

          padding: 8px 15px;

          cursor: pointer;

          font-weight: bold;
        }

        .logout-btn:hover {
          background-color: #f2f2f2;
        }

      `}</style>

      <nav className="navbar">

        {/* Logo / Title */}
        <div className="navbar-title">
          My Dashboard
        </div>

        {/* Right Side */}
        <div className="navbar-right">

          <span className="username">
            Welcome, Murugan
          </span>

          <button className="logout-btn" onClick={handleclick}>
            Logout
          </button>

        </div>

      </nav>
    </>
  );
};

export default NavbarCom;
