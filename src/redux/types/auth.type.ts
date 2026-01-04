/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/types/auth.type.ts
export type User = {
  id: string;
  name?: string;
  email: string;
  role: string;
  status?: string;
  isVerified?: boolean;
  lastLoginAt?: string;
  lastActiveAt?: string;
  profilePictureId?: string | null;
  profilePictureUrl?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type Shelter = {
  id: string;
  name: string;
  address?: string | null;
  phone?: string | null;
  description?: string | null;
  logoId?: string | null;
  logoUrl?: string | null;
  startTime?: string;
  endTime?: string;
  workingDays?: any[];
  status?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type TokenData = {
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt?: string;
};

export type LoginResponse = {
  success: boolean;
  message: string;
  data: {
    user: User;
    loginType?: string;
    isApproved?: boolean;
    role: string;
    token: TokenData;
    shelter?: Shelter; // For SHELTER_ADMIN responses
  };
};

export type RegisterResponse = {
  success: boolean;
  message: string;
  data: {
    shelter?: Shelter;
    user: User;
  };
};

export type TAuth = {
  user: User | null;
  token: string | null;
  shelter?: Shelter | null; // For SHELTER_ADMIN
};

export type RegisterRequest = {
  name: string;
  email: string;
  password: string;
  type: string;
  shelterName?: string;
  phone?: string;
  address?: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type ResetPasswordRequest = {
  otp: string;
  email: string;
  newPassword: string;
};

export type VerifyOtpRequest = {
  email: string;
  otp: string;
};

// // src/redux/types/auth.type.ts
// export type User = {
//   id: string;
//   name?: string;
//   email?: string;
//   role?: string;
//   businessName?: string;
//   address_Pickup_Location?: string;
//   phone?: string;
// };

// export type LoginResponse = {
//   success: boolean;
//   message: string;
//   data: {
//     accessToken: string;
//     refresh_token?: string;
//     role?: string;
//     userId?: string;
//     // sometimes backend returns user object - keep flexible
//     user?: Partial<User>;
//   };
// };

// export type RegisterResponse = {
//   success: boolean;
//   message: string;
//   data: User;
// };

// export type TAuth = {
//   user: User | null;
//   token: string | null;
// };

// export type RegisterRequest = {
//   name: string;
//   businessName?: string;
//   address_Pickup_Location?: string;
//   phone?: string;
//   email: string;
//   password: string;
// };

// export type LoginRequest = {
//   email: string;
//   password: string;
// };

// export type User = {
//   id: string;
//   name: string;
//   email: string;
//   role: "admin" | "client" | "distributor" | "accountant";
//   businessName?: string;
//   address_Pickup_Location?: string;
//   phone?: string;
// };

// export type LoginResponse = {
//   success: boolean;
//   message: string;
//   data: {
//     accessToken: string;
//     user: User;
//   };
// };

// export type RegisterResponse = {
//   success: boolean;
//   message: string;
//   data: User;
// };

// export type TAuth = {
//   user: User | null;
//   token: string | null;
// };

// export type RegisterRequest = {
//   name: string;
//   businessName: string;
//   address_Pickup_Location: string;
//   phone: string;
//   email: string;
//   password: string;
// };

// export type LoginRequest = {
//   email: string;
//   password: string;
// };
