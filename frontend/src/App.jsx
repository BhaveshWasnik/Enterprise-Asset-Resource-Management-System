import Sidebar from "./components/layout/Sidebar";
import Navbar from "./components/layout/Navbar";
import Dashboard from "./pages/dashboard/Dashboard";
import AppRoutes from "./routes/AppRoutes";
function App() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="flex-1 ml-64">
        <Navbar />

        <div className="p-6">
          <AppRoutes />
        </div>
      </div>
    </div>
  );
}

export default App;