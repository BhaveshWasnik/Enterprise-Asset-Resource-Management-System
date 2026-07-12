import { Link } from "react-router-dom";
import {
  FaHome,
  FaLaptop,
  FaUsers,
  FaCalendarAlt,
  FaTools,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen fixed bg-slate-900 border-r border-slate-800">

      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">
          AssetFlow
        </h1>
      </div>

      <nav className="flex flex-col gap-2 px-4">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-500/20 transition"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/assets"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-500/20 transition"
        >
          <FaLaptop />
          Assets
        </Link>

        <Link
          to="/employees"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-500/20 transition"
        >
          <FaUsers />
          Employees
        </Link>

        <Link
          to="/booking"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-500/20 transition"
        >
          <FaCalendarAlt />
          Booking
        </Link>

        <Link
          to="/maintenance"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-indigo-500/20 transition"
        >
          <FaTools />
          Maintenance
        </Link>
        <Link to="/categories">
  Categories
</Link>

<Link to="/employees">
  Employees
</Link>

<Link to="/assets">
  Assets
</Link>

<Link to="/allocation">
  Allocation
</Link>

<Link to="/booking">
Booking
</Link>
      </nav>
    </div>
  );
}