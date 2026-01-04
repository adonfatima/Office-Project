// Types for Driver API responses

// Single driver type based on Swagger response
export interface Driver {
  driverId: string;
  userId: string;
  userName: string;
  userEmail: string;
  userRole: string;
  profilePictureUrl: string | null;
  userPhone: string;
  state: string;
  address: string;
  vehicleType: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
  previousExperience: string;
  startTime: string;
  endTime: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  needsDriverLicense: boolean;
  needsVehicleRegistration: boolean;
  needsTransportCertificate: boolean;
  driverLicense: DriverDocument;
  vehicleRegistration: DriverDocument;
  transportCertificate: DriverDocument;
}

// Document type for driver documents
export interface DriverDocument {
  type: string;
  id: string | null;
  url: string | null;
  status: string;
  uploadedAt?: string;
  documentType?: string;
}

// API response type for approved drivers list
export interface ApprovedDriversResponse {
  success: boolean;
  message: string;
  data: Driver[];
  metadata: PaginationMetadata;
}

// API response type for single driver
export interface SingleDriverResponse {
  success: boolean;
  message: string;
  data: Driver;
}

// Pagination metadata
export interface PaginationMetadata {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

// Request parameters for fetching drivers
export interface GetDriversParams {
  page?: number;
  limit?: number;
  search?: string;
}

// Driver status for UI display (mapped from API status)
export type DriverStatusUI = "Available" | "In Break" | "On Route" | "Off Duty";

// Driver interface for UI components (mapped from API response)
export interface DriverUI {
  name: string;
  trips: number; // This will need to be fetched separately or calculated
  rating: number; // This might need to be fetched from a different endpoint
  status: DriverStatusUI;
  image: string;
  location: string;
  specialization: string;
  phone: string;
  email: string;
  driverId: string;
  vehicleType: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
}

// State for drivers slice
export interface DriversState {
  drivers: Driver[];
  currentDriver: Driver | null;
  uiDrivers: DriverUI[]; // Mapped drivers for UI
  loading: boolean;
  error: string | null;
  pagination: PaginationMetadata;
}

// Helper function to map API status to UI status
export const mapApiStatusToUI = (apiStatus: string): DriverStatusUI => {
  switch (apiStatus.toUpperCase()) {
    case "APPROVED":
      return "Available";
    case "PENDING":
      return "Off Duty";
    case "REJECTED":
      return "Off Duty";
    case "IN_TRANSIT":
      return "On Route";
    case "ON_BREAK":
      return "In Break";
    default:
      return "Off Duty";
  }
};

// Helper function to create image URL (using profile picture or placeholder)
export const getDriverImage = (driver: Driver): string => {
  return driver.profilePictureUrl || `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`;
};

// Helper function to map API driver to UI driver
export const mapDriverToUI = (driver: Driver, trips?: number, rating?: number): DriverUI => {
  return {
    name: driver.userName,
    trips: trips || 0, // You'll need to fetch this from driver stats or trips API
    rating: rating || 4.5, // Default rating if not available
    status: mapApiStatusToUI(driver.status),
    image: getDriverImage(driver),
    location: `${driver.address}, ${driver.state}`,
    specialization: `${driver.vehicleType} Specialist, ${driver.yearsOfExperience} years experience`,
    phone: driver.userPhone,
    email: driver.userEmail,
    driverId: driver.driverId,
    vehicleType: driver.vehicleType,
    vehicleCapacity: driver.vehicleCapacity,
    yearsOfExperience: driver.yearsOfExperience,
  };
};