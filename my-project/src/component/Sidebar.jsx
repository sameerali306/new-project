import LogOut from "./LogOut";
import { NavLink } from "react-router-dom";

import { Route, Routes } from "react-router-dom";
function Sidebar() {
  return (
    <div className="sidebar-container">
      <NavLink to="/dashboard" className="dashboard active">
        <i className="fa-solid fa-gauge"></i> Dashboard
      </NavLink>

      <NavLink to="/manage-liscence" className="dashboard active">
        <i className="fa-solid fa-id-card"></i> Manage liscense
      </NavLink>

      <NavLink to="/subscription" className="dashboard active">
        <i className="fa-solid fa-star"></i> subscription
      </NavLink>
      <NavLink to="/notification" className="dashboard active">
        <i className="fa-solid fa-bell"></i> Notification
      </NavLink>
      <NavLink to="/setting" className="dashboard active">
        <i className="fa-solid fa-gear"></i> Setting
      </NavLink>
      <NavLink to="/profile" className="dashboard active">
        <i className="fa-solid fa-user"></i> Profiles
      </NavLink>

      <Routes>
        <Route path="/" element={<LogOut />} />
      </Routes>
    </div>
  );
}

export default Sidebar;
