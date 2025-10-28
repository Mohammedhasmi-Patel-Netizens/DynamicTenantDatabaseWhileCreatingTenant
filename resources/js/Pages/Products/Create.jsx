import React, { useState } from "react";
import { router } from "@inertiajs/react";

export default function Create() {
  const [values, setValues] = useState({ name: "", price: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.post("/products", values, {
      onError: (err) => setErrors(err),
      onSuccess: () => setValues({ name: "", price: "" }),
    });
  };

  return (
    <div className="max-w-lg mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Add New Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Product Name</label>
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={handleChange}
            className="border rounded w-full p-2"
          />
          {errors.name && <div className="text-red-500 text-sm">{errors.name}</div>}
        </div>

        <div>
          <label className="block mb-1">Price</label>
          <input
            type="number"
            name="price"
            value={values.price}
            onChange={handleChange}
            className="border rounded w-full p-2"
          />
          {errors.price && <div className="text-red-500 text-sm">{errors.price}</div>}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Create
        </button>
      </form>
    </div>
  );
}
