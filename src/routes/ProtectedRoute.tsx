import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCurrentToken, useCurrentUser } from "@/redux/features/auth/authSlice";
import { ReactNode } from "react";

interface ProtectedRouteProps {
    children: ReactNode;
    allowedRoles?: string[];
}

const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
    const token = useAppSelector(useCurrentToken);
    const user = useAppSelector(useCurrentUser);
    const location = useLocation();

    if (!token) {
        // Redirect to login if not authenticated
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        // Redirect to home if user doesn't have the required role
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
