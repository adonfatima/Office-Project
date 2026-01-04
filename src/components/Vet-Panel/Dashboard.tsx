import ActiveTripsTable from "@/components/Vet-Panel/ActiveTripsTable";
import DashboardCard from "@/components/Vet-Panel/DashboardCard";

// import TransportDashboard from "@/components/ShelterDashboard/Dashboard/TransportDashboard";
import VetDasTopbar from "./Vet-Appointments/VetDasTopbar";
import TransportDashboard from "./TransportDashboard";

const Dashboard = () => {
  return (
    <div className=" space-y-6">
      <div>
        <VetDasTopbar></VetDasTopbar>
      </div>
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
