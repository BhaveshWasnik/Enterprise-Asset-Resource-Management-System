import { useEffect, useState } from "react";
import axios from "axios";

import KPI from "../../components/dashboard/KPI";
import Charts from "../../components/dashboard/Charts";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState({});

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/dashboard"
        );

        setDashboard(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="space-y-8">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <KPI
          title="Total Assets"
          value={dashboard.totalAssets || 0}
        />

        <KPI
          title="Allocated"
          value={dashboard.allocatedAssets || 0}
        />

        <KPI
          title="Bookings"
          value={dashboard.activeBookings || 0}
        />

        <KPI
          title="Maintenance"
          value={dashboard.maintenanceAssets || 0}
        />

      </div>

      <Charts />

    </div>
  );
}