/* eslint-disable @typescript-eslint/no-explicit-any */
// src/hooks/useDriverRegistration.ts
import { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { useRegisterDriverMutation } from "@/redux/features/driver/driverRegApi";
import { DriverRegistrationRequest } from "@/redux/types/driverRegTypes";


export const useDriverRegistration = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [registerDriver, { isLoading, error }] = useRegisterDriverMutation();
  console.log(dispatch);
  const [registrationError, setRegistrationError] = useState<string | null>(null);
  
  const submitRegistration = async (data: DriverRegistrationRequest) => {
    try {
      setRegistrationError(null);
      
      const formData = new FormData();
      
      // Append all fields
      Object.entries(data).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (value instanceof File) {
            formData.append(key, value);
          } else {
            formData.append(key, value.toString());
          }
        }
      });
      
      const response = await registerDriver(formData).unwrap();
      return response;
      
    } catch (err: any) {
      const errorMessage = err?.data?.message || "Registration failed. Please try again.";
      setRegistrationError(errorMessage);
      throw new Error(errorMessage);
    }
  };
  
  return {
    submitRegistration,
    isLoading,
    error: error || registrationError,
    resetError: () => setRegistrationError(null),
  };
};