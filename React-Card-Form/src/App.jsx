import React, { useState } from "react";
import Cards from "./Components/Cards";
import Form from "./Components/Form";

function App() {
  const [users, setUsers] = useState([]);

  // delete user by index
  const handleRemove = (id) => {
    setUsers((prev) => prev.filter((_, index) => index !== id));
  };

  // add new user
  const handleFormSubmitData = (data) => {
    setUsers((prev) => [...prev, data]);
  };

  return (
    <div>
      {/* show cards */}
      <Cards users={users} handleRemove={handleRemove} />

      {/* add new card form */}
      <Form handleFormSubmitData={handleFormSubmitData} />
    </div>
  );
}

export default App;
