import { useEffect, useState } from "react";
import axios from "axios";
import {
  getBookings,
  createBooking,
} from "../api/bookingApi";

export default function Booking() {
  const [bookings, setBookings] = useState([]);
  const [assets, setAssets] = useState([]);
  const [employees, setEmployees] = useState([]);

  const [formData, setFormData] = useState({
    asset: "",
    employee: "",
    startDate: "",
    endDate: "",
  });

  const fetchData = async () => {
    const bookingRes = await getBookings();

    const assetRes = await axios.get(
      "http://localhost:5000/api/assets"
    );

    const empRes = await axios.get(
      "http://localhost:5000/api/employees"
    );

    setBookings(bookingRes.data);
    setAssets(assetRes.data);
    setEmployees(empRes.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createBooking(formData);

    fetchData();

    setFormData({
      asset: "",
      employee: "",
      startDate: "",
      endDate: "",
    });
  };

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Resource Booking
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700"
      >
        <div className="grid md:grid-cols-2 gap-4">

          <select
            value={formData.asset}
            onChange={(e) =>
              setFormData({
                ...formData,
                asset: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900"
          >
            <option>Select Asset</option>

            {assets.map((asset) => (
              <option
                key={asset._id}
                value={asset._id}
              >
                {asset.assetTag}
              </option>
            ))}
          </select>

          <select
            value={formData.employee}
            onChange={(e) =>
              setFormData({
                ...formData,
                employee: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900"
          >
            <option>Select Employee</option>

            {employees.map((emp) => (
              <option
                key={emp._id}
                value={emp._id}
              >
                {emp.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={formData.startDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                startDate: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900"
          />

          <input
            type="date"
            value={formData.endDate}
            onChange={(e) =>
              setFormData({
                ...formData,
                endDate: e.target.value,
              })
            }
            className="p-3 rounded-xl bg-slate-900"
          />

        </div>

        <button className="mt-4 px-6 py-3 bg-indigo-600 rounded-xl">
          Create Booking
        </button>
      </form>

      <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden">

        <table className="w-full">

          <thead>
            <tr className="bg-slate-900">
              <th className="p-4">Asset</th>
              <th className="p-4">Employee</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>

            {bookings.map((booking) => (
              <tr
                key={booking._id}
                className="border-t border-slate-700"
              >
                <td className="p-4">
                  {booking.asset?.assetTag}
                </td>

                <td className="p-4">
                  {booking.employee?.name}
                </td>

                <td className="p-4">
                  {booking.status}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}