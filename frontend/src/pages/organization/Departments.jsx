import { useEffect, useState } from "react";
import {
  getDepartments,
  createDepartment,
} from "../../api/departmentApi";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [name, setName] = useState("");

  const fetchDepartments = async () => {
    const res = await getDepartments();
    setDepartments(res.data);
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createDepartment({
      name,
    });

    setName("");

    fetchDepartments();
  };

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Departments
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700"
      >
        <input
          type="text"
          placeholder="Department Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700"
        />

        <button
          className="mt-4 bg-indigo-600 px-6 py-3 rounded-xl hover:bg-indigo-500"
        >
          Add Department
        </button>
      </form>

      {/* Table */}
      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden">

        <table className="w-full">

          <thead>
            <tr className="bg-slate-900">
              <th className="p-4 text-left">
                Name
              </th>
            </tr>
          </thead>

          <tbody>

            {departments.map((dept) => (
              <tr
                key={dept._id}
                className="border-t border-slate-700"
              >
                <td className="p-4">
                  {dept.name}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}