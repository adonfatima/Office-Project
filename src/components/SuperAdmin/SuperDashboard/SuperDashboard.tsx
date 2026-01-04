import AdminCard from "./AdminCard";
import QuickActions from "./QuickActions";
import SuperDasTopbar from "./SuperDasTopbar";
import TransportDashboard from "./TransportDashboard";

const SuperDashboard = () => {
  return (
    <div>
      <SuperDasTopbar></SuperDasTopbar>
      <AdminCard></AdminCard>
      <TransportDashboard></TransportDashboard>
      <QuickActions></QuickActions>
    </div>
  );
};

export default SuperDashboard;
