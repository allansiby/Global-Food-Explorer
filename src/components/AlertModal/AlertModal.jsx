import { AlertTriangle, X } from "lucide-react";
import "./AlertModal.css";

const AlertModal = ({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel, 
  confirmText = "Confirm", 
  cancelText = "Cancel",
  type = "warning" 
}) => {
  if (!isOpen) return null;

  return (
    <div className="alert-overlay animate-fade-in">
      <div className="alert-modal">
        <div className="alert-header">
          <div className={`alert-icon-container ${type}`}>
            <AlertTriangle size={24} />
          </div>
          <button className="alert-close-btn" onClick={onCancel}>
            <X size={20} />
          </button>
        </div>
        
        <div className="alert-body">
          <h3>{title}</h3>
          <p>{message}</p>
        </div>

        <div className="alert-footer">
          {onCancel && (
            <button className="alert-btn cancel-btn" onClick={onCancel}>
              {cancelText}
            </button>
          )}
          <button className={`alert-btn confirm-btn ${type}`} onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertModal;
