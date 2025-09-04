import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";


const Sidebar = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);


  const toggleSidebar = () => setIsOpen((v) => !v);


  const menuItems = [
    { path: "/", name: "Dashboard" },
    { path: "/users", name: "Users" },
    { path: "/analytics", name: "Analytics" },
    { path: "/messages", name: "Messages" },
    { path: "/products", name: "Products" },
    { path: "/orders", name: "Orders" },
  ];


  return (
    <div className="d-flex">
      {/* Sidebar */}
      <div
        className="bg-dark text-white vh-100 p-3 d-flex flex-column"
        style={{
          width: isOpen ? "200px" : "60px",
          transition: "width 0.3s",
          overflow: "hidden", // prevents partial text showing
        }}
      >
        {/* Toggle Button */}
        <button
          className="btn btn-outline-light mb-3 w-100"
          onClick={toggleSidebar}
          aria-label="Toggle menu"
        >
          Menu
        </button>


        {/* Menu */}
        <ul className="list-unstyled m-0">
          {menuItems.map((item) => (
            <li key={item.path} className="mb-2">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `text-decoration-none d-flex align-items-center ${
                    isActive ? "bg-secondary" : ""
                  }`
                }
                style={{
                  borderRadius: "4px",
                  padding: "8px",
                }}
              >
                {/* Left: compact initial when closed */}
                <span
                  className="d-inline-flex justify-content-center align-items-center me-2 bg-light text-dark"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 4,
                    fontWeight: 600,
                    flex: "0 0 28px",
                  }}
                  title={item.name}
                >
                  {item.name.charAt(0)}
                </span>


                {/* Right: full label only when open */}
                {isOpen && (
                  <span
                    className="text-white"
                    style={{
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.name}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>


      {/* Main Content */}
      <div className="flex-grow-1 p-3">{children}</div>
    </div>
  );
};


export default Sidebar;
