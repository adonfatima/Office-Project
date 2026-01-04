import { useEffect } from "react";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import {
  useCurrentUser,
  useCurrentToken,
} from "@/redux/features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import Login from "./Login";

const Home = () => {
  const token = useAppSelector(useCurrentToken);
  const user = useAppSelector(useCurrentUser);
  const navigate = useNavigate();

  useEffect(() => {
    if (token && user?.role) {
      // Redirect based on user role
      switch (user.role) {
        case "SHELTER_ADMIN":
        case "MANAGER":
          navigate("/shelter-dashboard", { replace: true });
          break;
        case "DRIVER":
          navigate("/driver-dashboard", { replace: true });
          break;
        case "VETERINARIAN":
          navigate("/vet-dashboard", { replace: true });
          break;
        case "SUPER_ADMIN":
        case "ADMIN":
          navigate("/superadmin-dashboard", { replace: true });
          break;
        default:
          navigate("/login", { replace: true });
      }
    }
  }, [token, user, navigate]);

  // Show login page if not authenticated
  if (!token) return <Login />;

  // Optional: show loading while redirecting
  return <div>Redirecting...</div>;
};

export default Home;
