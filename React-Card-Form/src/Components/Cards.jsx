import React from "react";
import Card from "./Card";

function Cards({ users, handleRemove }) {
  return (
    <div>
      {users.map((user, index) => (
        <Card
          key={index}
          user={user}
          onDelete={() => handleRemove(index)}
        />
      ))}
    </div>
  );
}

export default Cards;
