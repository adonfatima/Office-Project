import SectionTitle from "@/common/SectionTitle";
import ManageVetTable from "./ManageVetTable";

const ManageVet = () => {
  return (
    <div className="space-y-6">
      <div>
        <SectionTitle
          title="Manage Veterinarians"
          description="Manage veterinarian accounts and permissions."
        />
      </div>
      <ManageVetTable/>
    </div>
  );
};

export default ManageVet;