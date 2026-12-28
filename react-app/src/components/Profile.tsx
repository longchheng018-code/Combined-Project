import { useState } from "react";
import type { User } from "../types";

type ProfileProps = {
user: User;
loginTime: string;
orderCount: number;
onUpdate: (updatedUser: User) => void;
onClose: () => void;
};

function Profile({
user,
loginTime,
orderCount,
onUpdate,
onClose,
}: ProfileProps) {
const [name, setName] = useState(user.name);
const [phone, setPhone] = useState(user.phone);
const [editing, setEditing] = useState(false);

function handleSave() {
if (name.trim() === "" || phone.trim() === "") {
alert("Please enter your name and phone number.");
return;
}

const updatedUser: User = {
  ...user,
  name: name.trim(),
  phone: phone.trim(),
};

localStorage.setItem(
  "restaurantUser",
  JSON.stringify(updatedUser)
);

onUpdate(updatedUser);
setEditing(false);

alert("Profile updated successfully.");


}

function handleCancel() {
setName(user.name);
setPhone(user.phone);
setEditing(false);
}

return (
<section className="profile" id="profile">
<div className="profile-card">
<div className="profile-header">
<div className="profile-avatar">
👤
</div>

      <h2>My Profile</h2>
      <p>Manage your personal information</p>
    </div>

    {editing ? (
      <div className="profile-edit-form">
        <label>Name</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name"
        />

        <label>Phone Number</label>

        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
        />

        <div className="profile-actions">
          <button
            className="profile-save-button"
            onClick={handleSave}
          >
            💾 Save
          </button>

          <button
            className="profile-cancel-button"
            onClick={handleCancel}
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    ) : (
      <div className="profile-info">
        <div className="profile-info-row">
          <span>👤</span>
          <div>
            <small>Name</small>
            <strong>{user.name}</strong>
          </div>
        </div>

        <div className="profile-info-row">
          <span>📱</span>
          <div>
            <small>Phone</small>
            <strong>{user.phone}</strong>
          </div>
        </div>

        <div className="profile-info-row">
          <span>🕐</span>
          <div>
            <small>Login</small>
            <strong>{loginTime}</strong>
          </div>
        </div>

        <div className="profile-info-row">
          <span>📋</span>
          <div>
            <small>Orders</small>
            <strong>{orderCount}</strong>
          </div>
        </div>

        <button
          className="profile-edit-button"
          onClick={() => setEditing(true)}
        >
          ✏️ Edit Profile
        </button>

        <button
          className="profile-back-button"
          onClick={onClose}
        >
          ← Back
        </button>
      </div>
    )}
  </div>
</section>


);
}

export default Profile;