import "./Sidebar.css";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Utensils, Users, UserPlus } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <div className="sidebar">
      <div className="menu">
        <Link to="/dashboard" className={`item ${isActive('/dashboard')}`}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link to="/foods" className={`item ${isActive('/foods')}`}>
          <Utensils size={20} />
          <span>Global Foods</span>
        </Link>

        <Link to="/create-user" className={`item ${isActive('/create-user')}`}>
          <UserPlus size={20} />
          <span>Create User</span>
        </Link>

        <Link to="/users" className={`item ${isActive('/users')}`}>
          <Users size={20} />
          <span>User List</span>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;