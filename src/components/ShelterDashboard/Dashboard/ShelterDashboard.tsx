import ActiveTripsTable from "./components/ActiveTripsTable";
import DashboardCard from "./components/DashboardCard";
import TransportDashboard from "./components/TransportDashboard";

const Dashboard = () => {
  return (
    <div className=" space-y-6">
      <div>
        <DashboardCard />
      </div>
      <div>
        <ActiveTripsTable />
      </div>
      <div>
        <TransportDashboard />
      </div>
    </div>
  );
};

export default Dashboard;
