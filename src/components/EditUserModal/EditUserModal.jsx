import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import "./EditUserModal.css";

const editUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email"),
});

const EditUserModal = ({ user, index, closeModal, updateUser }) => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(editUserSchema),
    defaultValues: { name: user.name, email: user.email }
  });

  const onSubmit = (data) => {
    updateUser(index, data);
    closeModal();
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="modal-content">
        <div className="modal-header">
          <h3>Edit User</h3>
          <button className="close-btn" onClick={closeModal}>
            <X size={20} />
          </button>
        </div>

        <form className="edit-user-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              {...register("name")}
            />
            {errors.name && <span className="error">{errors.name.message}</span>}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              {...register("email")}
            />
            {errors.email && <span className="error">{errors.email.message}</span>}
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={closeModal}>
              Cancel
            </button>
            <button type="submit" className="save-btn">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;