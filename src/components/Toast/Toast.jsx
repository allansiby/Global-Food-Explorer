import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";
import "./Toast.css";

const Toast = ({ message, isVisible, onClose, type = "success" }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); 
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`toast-container animate-slide-up ${type}`}>
      <div className="toast-content">
        <CheckCircle2 size={20} className="toast-icon" />
        <p>{message}</p>
      </div>
      <button className="toast-close" onClick={onClose}>
        <X size={16} />
      </button>
    </div>
  );
};

export default Toast;
