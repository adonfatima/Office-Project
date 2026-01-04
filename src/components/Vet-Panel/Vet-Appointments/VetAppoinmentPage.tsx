import SectionTitle from "@/common/SectionTitle";
import AppoinmentCard from "./AppoinmentCard";
import AppoinmentTable from "./AppoinmentTable";

const VetAppoinmentPage = () => {
  return (
    <div className=" space-y-5">
      <SectionTitle
        title="Vet Appointments"
        description="Manage your appointment schedule"
      />

      <div className="mb-8">
        <AppoinmentCard></AppoinmentCard>
      </div>

      <AppoinmentTable></AppoinmentTable>
    </div>
  );
};

export default VetAppoinmentPage;
