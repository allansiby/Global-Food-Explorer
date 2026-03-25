import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import "./Dashboard.css";
import { Users, Utensils, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  return (
    <div className="app-container">
      <Navbar />
      <div className="layout">
        <Sidebar />
        <div className="content animate-fade-in">
          <div className="dashboard-header">
            <h1>Food Items Dashboard</h1>
            <p>Welcome to the Food Explorer Dashboard.</p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon users-icon"><Users size={24} /></div>
              <div className="stat-info">
                <h3>Total Users</h3>
                <p>{users.length}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon food-icon"><Utensils size={24} /></div>
              <div className="stat-info">
                <h3>Explore Foods</h3>
                <Link to="/foods" className="action-link">View Foods &rarr;</Link>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon add-icon"><UserPlus size={24} /></div>
              <div className="stat-info">
                <h3>New User</h3>
                <Link to="/create-user" className="action-link">Create &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;