import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/dashboard/Dashboard";
import Departments from "../pages/organization/Departments";
import Categories from "../pages/organization/Categories";
import Employees from "../pages/organization/Employees";
import AssetList from "../assets/AssetList";
import Allocation from "../pages/allocation/Allocation";
import Booking from "../booking/Booking";
export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/departments"
        element={<Departments />}
      />

      <Route
        path="/categories"
        element={<Categories />}
      />

      <Route
        path="/employees"
        element={<Employees />}
      />

      <Route
  path="/assets"
  element={<AssetList />}
/>

<Route
  path="/allocation"
  element={<Allocation />}
/>

<Route
  path="/booking"
  element={<Booking />}
/>
    </Routes>

    
  );
}