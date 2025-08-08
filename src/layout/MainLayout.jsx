import React from "react";
import Header from "../components/Header.jsx";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="flex">
      <Header />

      <Outlet />
    </div>
  );
};

export default MainLayout;
