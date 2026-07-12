import { useEffect, useState } from "react";
import {
  getEmployees,
  createEmployee,
} from "../../api/employeeApi";

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createEmployee(formData);

    setFormData({
      name: "",
      email: "",
      password: "",
    });

    fetchEmployees();
  };

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Employees
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700"
      >
        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({
                ...formData,
                password: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900 border border-slate-700"
          />

        </div>

        <button
          className="mt-4 bg-indigo-600 px-6 py-3 rounded-xl"
        >
          Add Employee
        </button>
      </form>

      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden">

        <table className="w-full">

          <thead>
            <tr className="bg-slate-900">
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Role</th>
            </tr>
          </thead>

          <tbody>

            {employees.map((emp) => (
              <tr
                key={emp._id}
                className="border-t border-slate-700"
              >
                <td className="p-4">{emp.name}</td>
                <td className="p-4">{emp.email}</td>
                <td className="p-4">{emp.role}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}