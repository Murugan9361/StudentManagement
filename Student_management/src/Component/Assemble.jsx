
import React from "react";
import Sidebar from "./Sidebar";
import NavbarCom from "./NavbarCom";
import { Outlet } from "react-router-dom";

const Assemble = () => {
  return (
    <>
      <Sidebar />
      <NavbarCom />

      <main className="main-content">
        <Outlet />
      </main>

      <style>{`
        .main-content {
          margin-left: 230px;
          padding-top: 60px;
          min-height: 100vh;
          background-color: #f5f6fa;
        }
      `}</style>
    </>
  );
};

export default Assemble;

