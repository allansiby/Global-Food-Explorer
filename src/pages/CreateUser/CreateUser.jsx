import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Toast from "../../components/Toast/Toast";
import "./CreateUser.css";

const createUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email"),
});

const CreateUser = () => {
  const [showToast, setShowToast] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: zodResolver(createUserSchema)
  });

  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const newUser = { name: data.name, email: data.email };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    setShowToast(true);
    reset();
  };

  return (
    <div className="app-container">
      <Toast 
        message="User successfully added!" 
        isVisible={showToast} 
        onClose={() => setShowToast(false)} 
      />
      <Navbar />
      <div className="layout">
        <Sidebar />
        <div className="content animate-fade-in">
          <div className="card">
            <div className="header">
              <h2>Create New User</h2>
              <p>Add a new member to the platform.</p>
            </div>
            <form className="form" onSubmit={handleSubmit(onSubmit)}>
              <div className="group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Alan Siby"
                  {...register("name")}
                />
                {errors.name && <span className="error">{errors.name.message}</span>}
              </div>

              <div className="group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. alan@example.com"
                  {...register("email")}
                />
                {errors.email && <span className="error">{errors.email.message}</span>}
              </div>

              <button type="submit" className="btn">Create User</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateUser;