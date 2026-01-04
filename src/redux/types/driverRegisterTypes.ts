// Driver registration types based on Swagger API response
export interface DriverRegisterRequest {
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  state: string;
  vehicleType: string;
  licenseNumber: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
  previousExperience: string;
  driverLicense: File | null;
  vehicleRegistration: File | null;
  transportCertificate: File | null;
}

export interface Driver {
  id: string;
  userId: string;
  phone: string;
  state: string;
  address: string;
  vehicleType: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
  previousExperience: string;
  startTime: string;
  endTime: string;
  workingDays: string[];
  driverLicenseId: string;
  driverLicenseUrl: string;
  driverLicenseStatus: string;
  vehicleRegistrationId: string;
  vehicleRegistrationUrl: string;
  vehicleRegistrationStatus: string;
  transportCertificateId: string;
  transportCertificateUrl: string;
  transportCertificateStatus: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'DRIVER' | 'VETERINARIAN' | 'SHELTER_ADMIN' | 'MANAGER' | 'ADMIN' | 'SUPER_ADMIN';
  status: 'ACTIVE' | 'INACTIVE' | 'PENDING';
  isVerified: boolean;
  lastLoginAt: string | null;
  lastActiveAt: string | null;
  profilePictureId: string | null;
  profilePictureUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DriverRegisterResponse {
  success: boolean;
  message: string;
  data: {
    driver: Driver;
    user: User;
  };
}

export interface DriverRegisterState {
  loading: boolean;
  success: boolean;
  error: string | null;
  driverData: Driver | null;
  userData: User | null;
  registrationStep: number;
  registrationData: Partial<DriverRegisterRequest>;
}

export interface FormDataState {
  // Personal Information
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  state: string;

  // Vehicle Information
  vehicleType: string;
  licenseNumber: string;
  vehicleCapacity: number;

  // Experience
  yearsOfExperience: number;
  previousExperience: string;

  // Documents
  driverLicense: File | null;
  vehicleRegistration: File | null;
  transportCertificate: File | null;

  // Training
  trainingCompleted: boolean;
  trainingConfirmed: boolean;
}