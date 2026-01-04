import SectionTitle from "@/common/SectionTitle";
import ManageDriverTable from "./ManageDriverTable";

const ManageDriver = () => {
  return (
    <div className="space-y-6">
      <div>
        <SectionTitle
          title="Manage Drivers"
          description="Manage driver accounts, performance, and payments."
        />
      </div>
      <ManageDriverTable/>
    </div>
  );
};

export default ManageDriver;