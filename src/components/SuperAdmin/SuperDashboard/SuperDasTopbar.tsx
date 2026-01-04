import SectionTitle from "@/common/SectionTitle";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCurrentUser } from "@/redux/features/auth/authSlice";

const SuperDasTopbar: React.FC = () => {
  const user = useAppSelector(useCurrentUser);
  const firstName = user?.name ? user.name.split(" ")[0] : "Admin";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="w-full ">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4 mb-4 md:mb-6">
        <SectionTitle
          title={`${getGreeting()}, ${firstName} 👋`}
          description="This is your super admin dashboard overview"
        />
      </div>
    </div>
  );
};

export default SuperDasTopbar;
