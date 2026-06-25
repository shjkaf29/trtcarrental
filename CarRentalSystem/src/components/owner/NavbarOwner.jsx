import React from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const NavbarOwner = () => {
  const { user } = useAppContext();

  return (
    <div className="flex items-center justify-between px-6 md:px-10 py-4 text-gray-600 border-b border-borderColor bg-white">
      <Link to="/" className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white font-bold">
          TRT
        </div>
        <div>
          <h1 className="font-bold text-gray-800">TRT Car Rental</h1>
          <p className="text-xs text-gray-500">Owner Dashboard</p>
        </div>
      </Link>

      <p>
        Welcome, <span className="font-medium">{user?.name || "User"}</span>
      </p>
    </div>
  );
};

export default NavbarOwner;