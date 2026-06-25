import React from "react";
import Router from "../../routes/Router.jsx";
import Sidebar from "../Sidebar/Sidebarr";
import TopNav from "../TopNav/TopNav";

import "../Sidebar/Sidebar.css";
import "../TopNav/TopNav.css";
import "./Layout.css";

const Layout = () => {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main__layout">
        <TopNav />

        <div className="content">
          <Router />
        </div>
      </div>
    </div>
  );
};

export default Layout;