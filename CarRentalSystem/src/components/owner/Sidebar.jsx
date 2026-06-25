import React, { useState } from "react";
import { assets, ownerMenuLinks } from "../../assets/assets";
import { NavLink, useLocation, Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Sidebar = () => {
  const { user, axios, fetchUser } = useAppContext();
  const location = useLocation();
  const [image, setImage] = useState("");

  const updateImage = async () => {
    try {
      const formData = new FormData();
      formData.append("image", image);

      const { data } = await axios.post("/api/owner/update-image", formData);

      if (data.success) {
        fetchUser();
        toast.success(data.message);
        setImage("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center pt-8 max-w-13 md:max-w-60 w-full border-r border-borderColor text-sm bg-white">
      <div className="group relative">
        <label htmlFor="image">
          <img
            src={
              image
                ? URL.createObjectURL(image)
                : user?.image ||
                  "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=300"
            }
            alt="profile"
            className="h-9 md:h-14 w-9 md:w-14 rounded-full mx-auto object-cover"
          />

          <input
            type="file"
            id="image"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0])}
          />

          <div className="absolute hidden top-0 right-0 left-0 bottom-0 bg-black/10 rounded-full group-hover:flex items-center justify-center cursor-pointer">
            <img src={assets.edit_icon} alt="edit" />
          </div>
        </label>
      </div>

      {image && (
        <button
          className="absolute top-2 right-2 flex items-center p-2 gap-1 bg-primary/10 text-primary cursor-pointer rounded"
          onClick={updateImage}
        >
          Save
          <img src={assets.check_icon} width={13} alt="" />
        </button>
      )}

      <p className="mt-2 text-base max-md:hidden font-medium">
        {user?.name || "User"}
      </p>

      <div className="w-full mt-4">
        {ownerMenuLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={`relative flex items-center gap-2 w-full py-3 pl-4 transition-all ${
              link.path === location.pathname
                ? "bg-primary/10 text-primary"
                : "text-gray-600 hover:bg-gray-50"
            }`}
          >
            <img
              src={
                link.path === location.pathname
                  ? link.coloredIcon
                  : link.icon
              }
              alt="menu icon"
            />

            <span className="max-md:hidden">{link.name}</span>

            {link.path === location.pathname && (
              <div className="bg-primary w-1.5 h-8 rounded-l right-0 absolute"></div>
            )}
          </NavLink>
        ))}

        <Link
          to="/"
          className="relative flex items-center gap-2 w-full py-3 pl-4 mt-3 border-t border-borderColor text-gray-600 hover:bg-primary/10 hover:text-primary transition-all"
        >
          <span className="text-lg">🏠</span>
          <span className="max-md:hidden">Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;