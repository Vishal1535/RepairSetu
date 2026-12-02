import React from "react";
import { Link } from "react-router-dom";

export const ProfileSlide = ({ user, closeDropdown }) => {
  const userMenu = [
    {
      icon: "👤",
      title: "My Profile",
      path: "/profile",
    },
    {
      icon: "🔍",
      title: "Find Mechanics",
      path: "/",
    },
    {
      icon: "📋",
      title: "My Bookings",
      path: "/my-bookings",
    },
  ];

  const mechanicMenu = [
    {
      icon: "📊",
      title: "Mechanic Dashboard",
      path: "/mechanic/dashboard",
    },
    {
      icon: "📋",
      title: "My Bookings",
      path: "/mechanic/my-bookings",
    },
    {
      icon: "👤",
      title: "My Profile",
      path: "/profile",
    },
  ];

  const adminMenu = [
    {
      icon: "📊",
      title: "Admin Dashboard",
      path: "/admin/dashboard",
    },
    {
      icon: "👥",
      title: "Manage Users",
      path: "/admin/users",
    },
    {
      icon: "🔧",
      title: "Manage Mechanics",
      path: "/admin/mechanics",
    },
    {
      icon: "📋",
      title: "Manage Bookings",
      path: "/admin/bookings",
    },
    {
      icon: "👤",
      title: "My Profile",
      path: "/profile",
    },
  ];

  let menuItems = userMenu;

  if (user?.role === "mechanic") {
    menuItems = mechanicMenu;
  } else if (user?.role === "admin") {
    menuItems = adminMenu;
  }

  return (
    <div>
      {menuItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className="fn-menu-link"
          onClick={closeDropdown}
        >
          <span className="fn-menu-icon">{item.icon}</span>
          {item.title}
        </Link>
      ))}
    </div>
  );
};
