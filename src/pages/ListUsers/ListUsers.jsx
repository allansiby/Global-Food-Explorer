import {useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import EditUserModal from "../../components/EditUserModal/EditUserModal";
import AlertModal from "../../components/AlertModal/AlertModal";
import Toast from "../../components/Toast/Toast";
import { Pencil, Trash2 } from "lucide-react";
import "./ListUsers.css";

const ListUsers = () => {
  const [users, setUsers] = useState(() => {
    const stored = JSON.parse(localStorage.getItem("users")) || [];
    return stored;
  });
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showDeleteToast, setShowDeleteToast] = useState(false);
  const initiateDelete = (index) => {
    setUserToDelete(index);
    setShowDeleteAlert(true);
  };

  const confirmDelete = () => {
    const updated = [...users];
    updated.splice(userToDelete, 1);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setShowDeleteAlert(false);
    setUserToDelete(null);
    setShowDeleteToast(true);
  };

  const openEdit = (user, index) => {
    setSelectedUser(user);
    setSelectedIndex(index);
    setShowModal(true);
  };

  const handleUserUpdate = (index, updatedUser) => {
    const updated = [...users];
    updated[index] = updatedUser;
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setShowSuccessToast(true);
  };

  return (
    <div className="app-container">
      <AlertModal 
        isOpen={showDeleteAlert}
        title="Delete User"
        message="Are you sure you want to permanently delete this user? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        type="error"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteAlert(false)}
      />
      <Toast 
        message="User deleted successfully!" 
        isVisible={showDeleteToast} 
        onClose={() => setShowDeleteToast(false)} 
        type="success"
      />
      <Toast 
        message="Changes saved successfully!" 
        isVisible={showSuccessToast} 
        onClose={() => setShowSuccessToast(false)} 
        type="success"
      />

      <Navbar />
      <div className="layout">
        <Sidebar />
        <div className="content animate-fade-in">
          <div className="page-header">
            <h2>User Management</h2>
            <p>Manage existing user accounts and details.</p>
          </div>

          <div className="table-container">
            {users.length === 0 ? (
              <div className="empty-state">
                <p>No users found. Create a user to see them here.</p>
              </div>
            ) : (
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email Address</th>
                    <th className="action-col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={index}>
                      <td className="font-medium">{user.name}</td>
                      <td className="text-muted">{user.email}</td>
                      <td className="actions border-none">
                        <button 
                          onClick={() => openEdit(user, index)}
                          className="action-btn edit-btn"
                          title="Edit User"
                        >
                          <Pencil size={18} />
                        </button>
                        <button 
                          onClick={() => initiateDelete(index)}
                          className="action-btn delete-btn"
                          title="Delete User"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <EditUserModal
          user={selectedUser}
          index={selectedIndex}
          closeModal={() => setShowModal(false)}
          updateUser={handleUserUpdate}
        />
      )}
    </div>
  );
};

export default ListUsers;