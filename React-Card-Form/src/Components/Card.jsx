import React from "react";

function Card({ user, onDelete }) {
  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <img src={user.image} alt="user" width="100" />
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default Card;
