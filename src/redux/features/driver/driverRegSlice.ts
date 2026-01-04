/* eslint-disable @typescript-eslint/no-explicit-any */
// src/redux/features/driver/driverRegSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RegistrationFormData {
  // Step 1: Basic Info
  email: string;
  password: string;
  name: string;
  phone: string;
  address: string;
  state: string;
  
  // Step 2: Vehicle Info
  vehicleType: string;
  licenseNumber: string;
  vehicleCapacity: number;
  yearsOfExperience: number;
  previousExperience?: string;
  
  // Step 3: Documents
  driverLicense: File | null;
  vehicleRegistration: File | null;
  transportCertificate: File | null;
  
  // Training completion
  trainingCompleted: boolean;
  trainingConfirmed: boolean;
}

interface RegistrationState {
  currentStep: number;
  formData: RegistrationFormData;
  registrationStatus: {
    loading: boolean;
    success: boolean;
    error: string | null;
    data: any | null;
  };
  stepsCompleted: {
    application: boolean;
    documents: boolean;
    training: boolean;
    review: boolean;
  };
}

const initialState: RegistrationState = {
  currentStep: 1,
  formData: {
    email: "",
    password: "",
    name: "",
    phone: "",
    address: "",
    state: "",
    vehicleType: "",
    licenseNumber: "",
    vehicleCapacity: 0,
    yearsOfExperience: 0,
    previousExperience: "",
    driverLicense: null,
    vehicleRegistration: null,
    transportCertificate: null,
    trainingCompleted: false,
    trainingConfirmed: false,
  },
  registrationStatus: {
    loading: false,
    success: false,
    error: null,
    data: null,
  },
  stepsCompleted: {
    application: false,
    documents: false,
    training: false,
    review: false,
  },
};

const driverRegSlice = createSlice({
  name: "driverRegistration",
  initialState,
  reducers: {
    setCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    
    setFormData: (state, action: PayloadAction<Partial<RegistrationFormData>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    
    updateBasicInfo: (state, action: PayloadAction<{
      email: string;
      password: string;
      name: string;
      phone: string;
      address: string;
      state: string;
    }>) => {
      // Clean phone number before storing (remove all non-digit characters)
      const cleanPhone = action.payload.phone.replace(/\D/g, '');
      
      state.formData = { 
        ...state.formData, 
        ...action.payload,
        phone: cleanPhone // Store cleaned phone number
      };
      state.stepsCompleted.application = true;
    },
    
    updateVehicleInfo: (state, action: PayloadAction<{
      vehicleType: string;
      licenseNumber: string;
      vehicleCapacity: number;
      yearsOfExperience: number;
      previousExperience?: string;
    }>) => {
      state.formData = { 
        ...state.formData, 
        ...action.payload 
      };
      state.stepsCompleted.documents = true;
    },
    
    updateDocuments: (state, action: PayloadAction<{
      driverLicense: File;
      vehicleRegistration: File;
      transportCertificate: File;
    }>) => {
      state.formData = { 
        ...state.formData, 
        ...action.payload 
      };
    },
    
    completeTraining: (state, action: PayloadAction<{
      trainingCompleted: boolean;
      trainingConfirmed: boolean;
    }>) => {
      state.formData = { 
        ...state.formData, 
        ...action.payload 
      };
      state.stepsCompleted.training = true;
    },
    
    setRegistrationLoading: (state, action: PayloadAction<boolean>) => {
      state.registrationStatus.loading = action.payload;
    },
    
    setRegistrationSuccess: (state, action: PayloadAction<any>) => {
      state.registrationStatus.loading = false;
      state.registrationStatus.success = true;
      state.registrationStatus.data = action.payload;
      state.registrationStatus.error = null;
      state.stepsCompleted.review = true;
    },
    
    setRegistrationError: (state, action: PayloadAction<string>) => {
      state.registrationStatus.loading = false;
      state.registrationStatus.success = false;
      state.registrationStatus.error = action.payload;
    },
    
    resetRegistration: (state) => {
      console.log('resetRegistration',state);
      // Create a new state object to reset everything
      return {
        ...initialState,
        registrationStatus: {
          ...initialState.registrationStatus
        },
        stepsCompleted: {
          ...initialState.stepsCompleted
        }
      };
    },
    
    goToNextStep: (state) => {
      if (state.currentStep < 4) {
        state.currentStep += 1;
      }
    },
    
    goToPreviousStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
  },
});

export const {
  setCurrentStep,
  setFormData,
  updateBasicInfo,
  updateVehicleInfo,
  updateDocuments,
  completeTraining,
  setRegistrationLoading,
  setRegistrationSuccess,
  setRegistrationError,
  resetRegistration,
  goToNextStep,
  goToPreviousStep,
} = driverRegSlice.actions;

export default driverRegSlice.reducer;








// /* eslint-disable @typescript-eslint/no-explicit-any */
// // src/redux/features/driver/driverRegSlice.ts
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// interface RegistrationFormData {
//   // Step 1: Basic Info
//   email: string;
//   password: string;
//   name: string;
//   phone: string;
//   address: string;
//   state: string;
  
//   // Step 2: Vehicle Info
//   vehicleType: string;
//   licenseNumber: string;
//   vehicleCapacity: number;
//   yearsOfExperience: number;
//   previousExperience?: string;
  
//   // Step 3: Documents
//   driverLicense: File | null;
//   vehicleRegistration: File | null;
//   transportCertificate: File | null;
  
//   // Training completion
//   trainingCompleted: boolean;
//   trainingConfirmed: boolean;
// }

// interface RegistrationState {
//   currentStep: number;
//   formData: RegistrationFormData;
//   registrationStatus: {
//     loading: boolean;
//     success: boolean;
//     error: string | null;
//     data: any | null;
//   };
//   stepsCompleted: {
//     application: boolean;
//     documents: boolean;
//     training: boolean;
//     review: boolean;
//   };
// }

// // const initialState: RegistrationState = {
// //   currentStep: 1,
// //   formData: {
// //     email: "",
// //     password: "",
// //     name: "",
// //     phone: "",
// //     address: "",
// //     state: "",
// //     vehicleType: "",
// //     licenseNumber: "",
// //     vehicleCapacity: 0,
// //     yearsOfExperience: 0,
// //     previousExperience: "",
// //     driverLicense: null,
// //     vehicleRegistration: null,
// //     transportCertificate: null,
// //     trainingCompleted: false,
// //     trainingConfirmed: false,
// //   },
// // Check your driverRegSlice.ts has this action:

// const initialState: RegistrationState = {
//   currentStep: 1,
//   formData: {
//     email: "",
//     password: "",
//     name: "",
//     phone: "",
//     address: "",
//     state: "",
//     vehicleType: "",
//     licenseNumber: "",
//     vehicleCapacity: 0,
//     yearsOfExperience: 0,
//     previousExperience: "",
//     driverLicense: null,
//     vehicleRegistration: null,
//     transportCertificate: null,
//     trainingCompleted: false,
//     trainingConfirmed: false,
//   },
//   registrationStatus: {
//     loading: false,
//     success: false,
//     error: null,
//     data: null,
//   },
//   stepsCompleted: {
//     application: false,
//     documents: false,
//     training: false,
//     review: false,
//   },
// };

// const driverRegSlice = createSlice({
//   name: "driverRegistration",
//   initialState,
//   reducers: {
//     setCurrentStep: (state, action: PayloadAction<number>) => {
//       state.currentStep = action.payload;
//     },
    
//     setFormData: (state, action: PayloadAction<Partial<RegistrationFormData>>) => {
//       state.formData = { ...state.formData, ...action.payload };
//     },
    
//     updateBasicInfo: (state, action: PayloadAction<{
//       email: string;
//       password: string;
//       name: string;
//       phone: string;
//       address: string;
//       state: string;
//     }>) => {
//       state.formData = { ...state.formData, ...action.payload };
//       state.stepsCompleted.application = true;
//     },
    
//     updateVehicleInfo: (state, action: PayloadAction<{
//       vehicleType: string;
//       licenseNumber: string;
//       vehicleCapacity: number;
//       yearsOfExperience: number;
//       previousExperience?: string;
//     }>) => {
//       state.formData = { ...state.formData, ...action.payload };
//       state.stepsCompleted.documents = true;
//     },
    
//     updateDocuments: (state, action: PayloadAction<{
//       driverLicense: File;
//       vehicleRegistration: File;
//       transportCertificate: File;
//     }>) => {
//       state.formData = { ...state.formData, ...action.payload };
//     },
    
//     completeTraining: (state, action: PayloadAction<{
//       trainingCompleted: boolean;
//       trainingConfirmed: boolean;
//     }>) => {
//       state.formData = { ...state.formData, ...action.payload };
//       state.stepsCompleted.training = true;
//     },
    
//     setRegistrationLoading: (state, action: PayloadAction<boolean>) => {
//       state.registrationStatus.loading = action.payload;
//     },
    
//     setRegistrationSuccess: (state, action: PayloadAction<any>) => {
//       state.registrationStatus.loading = false;
//       state.registrationStatus.success = true;
//       state.registrationStatus.data = action.payload;
//       state.registrationStatus.error = null;
//       state.stepsCompleted.review = true;
//     },
    
//     setRegistrationError: (state, action: PayloadAction<string>) => {
//       state.registrationStatus.loading = false;
//       state.registrationStatus.success = false;
//       state.registrationStatus.error = action.payload;
//     },
    
//     // resetRegistration: (state) => {
//     //   return initialState;
//     // },
    
//     goToNextStep: (state) => {
//       if (state.currentStep < 4) {
//         state.currentStep += 1;
//       }
//     },
    
//     goToPreviousStep: (state) => {
//       if (state.currentStep > 1) {
//         state.currentStep -= 1;
//       }
//     },
//   },
// });

// export const {
//   setCurrentStep,
//   setFormData,
//   updateBasicInfo,
//   updateVehicleInfo,
//   updateDocuments,
//   completeTraining,
//   setRegistrationLoading,
//   setRegistrationSuccess,
//   setRegistrationError,
// //   resetRegistration,
//   goToNextStep,
//   goToPreviousStep,
// } = driverRegSlice.actions;

// export default driverRegSlice.reducer;