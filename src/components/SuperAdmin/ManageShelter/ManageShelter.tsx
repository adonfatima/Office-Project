import SectionTitle from "@/common/SectionTitle";
import ManageShelterTable from "./ManageShelterTable";

const ManageShelter = () => {
  return (
    <div className="space-y-6">
      <div>
        <SectionTitle
          title="Manage Shelter Admins"
          description="Manage shelter administrator accounts and permissions."
        />
      </div>
      <ManageShelterTable/>
    </div>
  );
};

export default ManageShelter;