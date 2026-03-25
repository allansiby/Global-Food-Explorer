import { useState, useRef, useEffect } from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { LogOut, ChevronDown, UserCircle } from "lucide-react";
import AlertModal from "../AlertModal/AlertModal";

const Navbar = () => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dropdownRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const firstLetter = user?.username ? user.username.charAt(0).toUpperCase() : "?";

  const confirmLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="navbar">
      <AlertModal 
        isOpen={showLogoutModal}
        title="Confirm Logout"
        message="Are you sure you want to exit your active session?"
        confirmText="Logout"
        cancelText="Cancel"
        type="warning"
        onConfirm={confirmLogout}
        onCancel={() => setShowLogoutModal(false)}
      />

      <h3>Global Food Explorer</h3>

      <div className="navbar-right" ref={dropdownRef}>
        <div 
          className="avatar-container" 
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <div className="avatar-circle">
            {firstLetter}
          </div>
          <span className="username-text">@{user?.username || "Guest"}</span>
          <ChevronDown size={16} className={`chevron-icon ${dropdownOpen ? 'rotated' : ''}`} />
        </div>

        {dropdownOpen && (
          <div className="dropdown-menu animate-fade-in">
            <div className="dropdown-header">
              <UserCircle size={18} />
              <span>{user?.username || "Guest"} Profile</span>
            </div>
            <hr className="dropdown-divider" />
            <button className="dropdown-item logout-action" onClick={handleLogoutClick}>
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;