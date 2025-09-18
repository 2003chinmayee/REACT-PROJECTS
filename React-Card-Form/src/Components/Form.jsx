import React from "react";
import { useForm } from "react-hook-form";

function Form({ handleFormSubmitData }) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    handleFormSubmitData(data); // send data to App
    reset(); // clear form
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name")} placeholder="Name" />
      <input {...register("email")} placeholder="Email" />
      <input {...register("image")} placeholder="Image URL" />
      <button type="submit">Add Card</button>
    </form>
  );
}

export default Form;

