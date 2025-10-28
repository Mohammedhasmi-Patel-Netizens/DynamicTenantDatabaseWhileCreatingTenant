import React from "react";
import { Link, usePage } from "@inertiajs/react";

export default  function Index() {
  const { tenants = [] } = usePage().props;

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Tenants</h1>

        <Link
          href={route("tenants.create")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Add Tenant
        </Link>
      </div>

      {tenants.length === 0 ? (
        <div className="text-gray-500 text-center py-6 border rounded">
          No tenants found.
        </div>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">UUID</th>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Database</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((tenant) => (
              <tr key={tenant.id}>
                <td className="border p-3">{tenant.id}</td>
                <td className="border p-3">{tenant.name}</td>
                <td className="border p-3">{tenant.email}</td>
                <td className="border p-3">{tenant.database}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
