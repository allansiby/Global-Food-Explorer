import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import Toast from "../../components/Toast/Toast";
import "./Register.css";

const registerSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required").min(6, "At least 6 characters")
});

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = () => {
    setShowToast(true);
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
    <div className="page">
      <Toast
        message="Registration successful! Redirecting..."
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
      <div className="left fade">
        <div className="box">
          <h2>Create Account</h2>
          <p className="sub">Join us and explore global cuisines!</p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="group">
              <input
                type="text"
                placeholder="Username"
                {...register("username")}
              />
              {errors.username && <span className="error">{errors.username.message}</span>}
            </div>

            <div className="group">
              <div className="pwd">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  {...register("password")}
                />
                <span className="eye" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={20} color="#666" /> : <Eye size={20} color="#666" />}
                </span>
              </div>
              {errors.password && <span className="error">{errors.password.message}</span>}
            </div>

            <button type="submit" className="btn">Sign Up</button>
          </form>

          <p className="link">
            Already have an account? <Link to="/">Log In</Link>
          </p>
        </div>
      </div>

      <div className="right">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
          alt="Premium raw ingredients"
        />
        <div className="overlay">
          <h2>Global Food Explorer</h2>
          <p>Discover foods from across the globe.</p>
        </div>
      </div>
    </div>
  );
};

export default Register;