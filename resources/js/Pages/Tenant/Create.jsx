import React, { useState } from "react";
import { useForm, Link } from "@inertiajs/react";

export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("tenants.store"));
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow p-6 rounded">
      <h1 className="text-2xl font-bold mb-4">Create Tenant</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold mb-1">Name</label>
          <input
            type="text"
            value={data.name}
            onChange={(e) => setData("name", e.target.value)}
            className="border rounded w-full p-2"
          />
          {errors.name && <div className="text-red-600 text-sm">{errors.name}</div>}
        </div>

        <div>
          <label className="block font-semibold mb-1">Email</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => setData("email", e.target.value)}
            className="border rounded w-full p-2"
          />
          {errors.email && <div className="text-red-600 text-sm">{errors.email}</div>}
        </div>

        <div>
          <label className="block font-semibold mb-1">Password</label>
          <input
            type="password"
            value={data.password}
            onChange={(e) => setData("password", e.target.value)}
            className="border rounded w-full p-2"
          />
          {errors.password && <div className="text-red-600 text-sm">{errors.password}</div>}
        </div>

        <div className="flex justify-between">
          <Link href={route("tenants.index")} className="text-gray-600 hover:underline">
            ← Back
          </Link>
          <button
            type="submit"
            disabled={processing}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {processing ? "Creating..." : "Create Tenant"}
          </button>
        </div>
      </form>
    </div>
  );
}
