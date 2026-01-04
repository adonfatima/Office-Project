import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import ResetPassword from "@/pages/ResetPassword";
import ShelterLayout from "@/Layout/ShelterLayout";
import ShelterDashboardPgae from "@/pages/Shelter/ShelterDashboardPgae";
import ShelterSettingsPage from "@/pages/Shelter/ShelterSettingsPage";
import AnimalsPage from "@/pages/Shelter/AnimalsPage";
import ShelterMessage from "@/components/ShelterDashboard/ShelterMessage/ShelterMessage";
import DriversPage from "@/pages/Shelter/DriversPage";
import DriverLayout from "@/Layout/DriverLayout";
import DriverDashboardPage from "@/pages/Driver/DriverDashboardPage";
import ActiveTrips from "@/pages/Driver/ActiveTrips";
import TripHistory from "@/pages/Driver/TripHistory";
import DriverMessage from "@/pages/Driver/DriverMessage";
import Payment from "@/pages/Driver/Payment";
import DriverSetting from "@/pages/Driver/DriverSetting";
import TransportPage from "@/pages/Shelter/TransportPage";
import VetLayout from "@/Layout/VetLayout";
import VetDashboardPgae from "@/components/Vet-Panel/VetDashboardPgae";
import VetMessage from "@/components/Vet-Panel/VetMessage";
import HealthReport from "@/components/Vet-Panel/HealthReport";
import VetSetting from "@/components/Vet-Panel/VetSetting/VetSetting";
import VetAppoinment from "@/components/Vet-Panel/Vet-Appointments/VetAppoinment";
import Animal from "@/components/Vet-Panel/Animal";
import VetLogin from "@/components/Vet-Panel/VetSetting/VetAuthentation/VetLogin";
import VetSignup from "@/components/Vet-Panel/VetSetting/VetAuthentation/VetSignup";
import DriverLoginPage from "@/pages/Shelter/DriverLoginPage";
import DriverRegApplication from "@/components/Driver/Auth/DriverRegApplication";
import DriverRegTraining from "@/components/Driver/Auth/DriverRegTraining";
import DriverRegDoc from "@/components/Driver/Auth/DriverRegDoc";
import DriverSubmitApplication from "@/components/Driver/Auth/DriverSubmitApplication";
import DriverCheckStatus from "@/components/Driver/Auth/DriverCheckStatus";
import DriverAccountApproved from "@/components/Driver/Auth/DriverAccountApproved";
import AdminLogin from "@/components/SuperAdmin/Authentation/AdminLogin";
import AdminSignup from "@/components/SuperAdmin/Authentation/AdminSignup";
import SuperLayout from "@/Layout/SuperLayout";
import SuperAdminDAshboard from "@/components/SuperAdmin/SuperAdminDAshboard";
import SuperDashboard from "@/components/SuperAdmin/SuperDashboard/SuperDashboard";
import ManageVet from "@/components/SuperAdmin/ManageVet/ManageVet";
import DriverProfile from "@/components/ShelterDashboard/Drivers/DriverProfile";
import SuperSettings from "@/components/SuperAdmin/SuperSettings/SuperSettings";
import ManageDriver from "@/components/SuperAdmin/ManageDriver/ManageDriver";
import ManageShelter from "@/components/SuperAdmin/ManageShelter/ManageShelter";
import PaymentManagement from "@/components/SuperAdmin/Paymentmanagement/PaymentManagement";
import PaymentAnalytics from "@/components/SuperAdmin/Paymentmanagement/PaymentAnalytics";
import ComplexityFeesPage from "@/components/SuperAdmin/Paymentmanagement/ComplexityFeesPage";
import PaymentConfiguration from "@/components/SuperAdmin/Paymentmanagement/PaymentConfiguration";
import ConnectAccountSuccess from "@/components/Driver/payment/ConnectAccountSuccess";
import ConnectAccountError from "@/components/Driver/payment/ConnectAccountError";
import ShelterPayment from "@/pages/Shelter/Payment";

import ProtectedRoute from "./ProtectedRoute";
import CreateTransportRequestPage from "@/components/ShelterDashboard/Transport/CreateTransportRequestModal";
import TransportDetailsPage from "@/components/ShelterDashboard/Transport/TransportDetails";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/reset-password",
        element: <ResetPassword />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
    ],
  },

  /* Shelter Dashboard */
  {
    path: "/shelter-dashboard",
    element: (
      <ProtectedRoute allowedRoles={["SHELTER_ADMIN", "MANAGER"]}>
        <ShelterLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" /> },
      {
        path: "dashboard",
        children: [
          { index: true, element: <ShelterDashboardPgae /> },
          { path: "active-trips", element: <ActiveTrips /> },
          { path: "trip-history", element: <TripHistory /> },
          {
            path: "create-transport-request",
            element: <CreateTransportRequestPage />,
          },
        ],
      },

      {
        path: "transport-request",
        children: [
          { index: true, element: <TransportPage /> },
          { path: ":id", element: <TransportDetailsPage /> },
          {
            path: "create-transport-request",
            element: <CreateTransportRequestPage />,
          },
        ],
      },
      { path: "message", element: <ShelterMessage /> },
      { path: "animals", element: <AnimalsPage /> },
      { path: "drivers", element: <DriversPage /> },
      { path: "drivers/:name", element: <DriverProfile /> },
      { path: "payment", element: <ShelterPayment /> },
      { path: "settings", element: <ShelterSettingsPage /> },
    ],
  },

  // Driver-panel
  {
    path: "/driver-login",
    element: <DriverLoginPage />,
  },
  {
    path: "/driver-register",
    element: <DriverRegApplication />,
  },
  {
    path: "/driver-register-training",
    element: <DriverRegTraining />,
  },

  {
    path: "/driver-register-documents",
    element: <DriverRegDoc />,
  },

  {
    path: "/driver-submit-application",
    element: <DriverSubmitApplication />,
  },
  {
    path: "/driver-application-submitted",
    element: <DriverCheckStatus />,
  },
  {
    path: "/driver-account-approved",
    element: <DriverAccountApproved />,
  },

  {
    path: "/driver-dashboard",
    element: (
      <ProtectedRoute allowedRoles={["DRIVER"]}>
        <DriverLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" /> },
      { path: "dashboard", element: <DriverDashboardPage /> },
      { path: "active-trips", element: <ActiveTrips /> },
      { path: "trip-history", element: <TripHistory /> },
      { path: "message", element: <DriverMessage /> },
      { path: "payment", element: <Payment /> },
      { path: "payment/connect-success", element: <ConnectAccountSuccess /> },
      { path: "payment/connect-error", element: <ConnectAccountError /> },
      { path: "settings", element: <DriverSetting /> },
    ],
  },
  {
    path: "/vet-dashboard/login",
    element: <VetLogin />,
  },
  {
    path: "/vet-dashboard/signup",
    element: <VetSignup />,
  },
  {
    path: "/vet-dashboard",
    element: (
      <ProtectedRoute allowedRoles={["VETERINARIAN"]}>
        <VetLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Navigate to="dashboard" /> },
      { path: "dashboard", element: <VetDashboardPgae /> },
      { path: "appointment", element: <VetAppoinment /> },
      { path: "message", element: <VetMessage /> },
      { path: "health", element: <HealthReport /> },
      { path: "vet-setting", element: <VetSetting /> },
      { path: "animal", element: <Animal /> },
    ],
  },

  // Super Admin Panel

  {
    path: "/superadmin-dashboard/login",
    element: <AdminLogin />,
  },
  {
    path: "/superadmin-dashboard/signup",
    element: <AdminSignup />,
  },
  {
    path: "/superadmin-dashboard",
    element: (
      <ProtectedRoute allowedRoles={["SUPER_ADMIN", "ADMIN"]}>
        <SuperLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <SuperAdminDAshboard /> },
      { path: "dashboard", element: <SuperDashboard /> },
      { path: "manage-vet", element: <ManageVet /> },
      { path: "message", element: <VetMessage /> },
      { path: "health", element: <HealthReport /> },
      { path: "vet-setting", element: <VetSetting /> },
      { path: "animal", element: <Animal /> },
      { path: "super-settings", element: <SuperSettings /> },
      { path: "payment", element: <Payment /> },
      { path: "payment-analytics", element: <PaymentAnalytics /> },
      { path: "payment-management", element: <PaymentManagement /> },
      { path: "manage-driver", element: <ManageDriver /> },
      { path: "manage-shelter", element: <ManageShelter /> },
      { path: "payment-pricing", element: <PaymentConfiguration /> },
      { path: "payment-complexity", element: <ComplexityFeesPage /> },
      { path: "payment-settings", element: <PaymentConfiguration /> },
      { path: "payment-configuration", element: <PaymentConfiguration /> },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

export default routes;
