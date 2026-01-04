import SectionTitle from "@/common/SectionTitle";
import DriverList from "./DriverList";

const Drivers = () => {
  return (
    <div className="space-y-4">
      <div>
        <SectionTitle
          title="Driver Information"
          description="Professional Animal Transport Driver"
        />
      </div>
      <div>
        <DriverList />
      </div>
    </div>
  );
};

export default Drivers;
