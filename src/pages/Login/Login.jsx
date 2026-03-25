import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import usersData from "../../utils/users.json";
import AlertModal from "../../components/AlertModal/AlertModal";
import "./Login.css";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data) => {
    const user = usersData.find(
      u => u.username === data.username && u.password === data.password
    );

    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/dashboard");
    } else {
      setShowErrorModal(true);
    }
  };

  return (
    <div className="login-page">
      <AlertModal 
        isOpen={showErrorModal}
        title="Invalid Credentials"
        message="The username or password you entered is incorrect. Please try again."
        confirmText="Try Again"
        type="error"
        onConfirm={() => setShowErrorModal(false)}
      />

      <div className="login-left">
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop"
          alt="Dark Moody Gastronomic delights"
        />
        <div className="login-overlay">
          <h2>Global Tastes</h2>
          <p>A world of flavors awaits your discovery.</p>
        </div>
      </div>

      <div className="login-right animate-fade-in">
        <div className="glass-container">
          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to your Food Explorer account to continue</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-group">
              <input
                type="text"
                placeholder="Username"
                {...register("username")}
              />
              {errors.username && <span className="error">{errors.username.message}</span>}
            </div>

            <div className="input-group">
              <div className="password-container">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  {...register("password")}
                />
                <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={20} color="#666" /> : <Eye size={20} color="#666" />}
                </span>
              </div>
              {errors.password && <span className="error">{errors.password.message}</span>}
            </div>

            <button type="submit" className="login-btn">Login</button>
          </form>

          <p className="register-link">
            Don't have an account? <Link to="/register">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;