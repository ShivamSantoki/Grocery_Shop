import React, { useState } from "react";
import "./Profile.css"; // Importing the external CSS

const Profile = () => {
  const [userData, setUserData] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "123-456-7890",
    address: "123, MyApp Street, City, Country",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-container">
      <h1 className="profile-title">My Profile</h1>
      <div className="profile-content">
        <div className="profile-info">
          <img
            src="https://img.icons8.com/ios-filled/100/user.png"
            alt="Profile"
            className="profile-image"
          />
          <h2>{userData.name}</h2>
          <p>{userData.email}</p>
          <p>{userData.phone}</p>
          <p>{userData.address}</p>
        </div>

        <div className="profile-form">
          <h3>Edit Profile</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={userData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={userData.email}
                onChange={handleChange}
                required
                placeholder="Your Email"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={userData.phone}
                onChange={handleChange}
                required
                placeholder="Your Phone Number"
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={userData.address}
                onChange={handleChange}
                required
                placeholder="Your Address"
              />
            </div>
            <button type="submit" className="submit-btn">Save Changes</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
