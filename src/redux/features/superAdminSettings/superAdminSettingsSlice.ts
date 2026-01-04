
// superAdminSettingsSlice.ts
import { ProfileFormData, UserProfile, NotificationSettings } from "@/redux/types/superAdminSettings";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SuperAdminSettingsState {
  profile: UserProfile | null;
  admins: UserProfile[];
  loading: boolean;
  error: string | null;
  formData: ProfileFormData;
  notificationSettings: NotificationSettings;
}

const initialNotificationSettings: NotificationSettings = {
  emailNotifications: true,
  smsNotifications: false,
  certificateNotifications: false,
  appointmentNotifications: true,
  tripNotifications: true,
  paymentNotifications: false,
};

const initialState: SuperAdminSettingsState = {
  profile: null,
  admins: [],
  loading: false,
  error: null,
  formData: {
    name: "",
    email: "",
    phone: "",
    address: "",
    description: "",
  },
  notificationSettings: initialNotificationSettings,
};

const superAdminSettingsSlice = createSlice({
  name: "superAdminSettings",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<UserProfile>) => {
      state.profile = action.payload;
      state.formData = {
        name: action.payload.name,
        email: action.payload.email,
        phone: state.formData.phone,
        address: state.formData.address,
        description: state.formData.description,
      };
    },
    setAdmins: (state, action: PayloadAction<UserProfile[]>) => {
      state.admins = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    updateFormData: (state, action: PayloadAction<Partial<ProfileFormData>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setNotificationSettings: (state, action: PayloadAction<NotificationSettings>) => {
      state.notificationSettings = action.payload;
    },
    updateNotificationSettings: (state, action: PayloadAction<Partial<NotificationSettings>>) => {
      state.notificationSettings = { ...state.notificationSettings, ...action.payload };
    },
    resetFormData: (state) => {
      if (state.profile) {
        state.formData = {
          name: state.profile.name,
          email: state.profile.email,
          phone: state.formData.phone,
          address: state.formData.address,
          description: state.formData.description,
        };
      }
    },
    clearState: () => initialState,
  },
});

export const {
  setProfile,
  setAdmins,
  setLoading,
  setError,
  updateFormData,
  setNotificationSettings,
  updateNotificationSettings,
  resetFormData,
  clearState,
} = superAdminSettingsSlice.actions;

export default superAdminSettingsSlice.reducer;








// import { ProfileFormData, UserProfile } from "@/redux/types/superAdminSettings";
// import { createSlice, PayloadAction } from "@reduxjs/toolkit";


// interface SuperAdminSettingsState {
//   profile: UserProfile | null;
//   admins: UserProfile[];
//   loading: boolean;
//   error: string | null;
//   formData: ProfileFormData;
//   notifications: {
//     email: boolean;
//     sms: boolean;
//     certification: boolean;
//     appointments: boolean;
//   };
// }

// const initialState: SuperAdminSettingsState = {
//   profile: null,
//   admins: [],
//   loading: false,
//   error: null,
//   formData: {
//     name: "",
//     email: "",
//     phone: "",
//     address: "",
//     description: "",
//   },
//   notifications: {
//     email: true,
//     sms: false,
//     certification: true,
//     appointments: true,
//   },
// };

// const superAdminSettingsSlice = createSlice({
//   name: "superAdminSettings",
//   initialState,
//   reducers: {
//     setProfile: (state, action: PayloadAction<UserProfile>) => {
//       state.profile = action.payload;
//       state.formData = {
//         name: action.payload.name,
//         email: action.payload.email,
//         phone: state.formData.phone,
//         address: state.formData.address,
//         description: state.formData.description,
//       };
//     },
//     setAdmins: (state, action: PayloadAction<UserProfile[]>) => {
//       state.admins = action.payload;
//     },
//     setLoading: (state, action: PayloadAction<boolean>) => {
//       state.loading = action.payload;
//     },
//     setError: (state, action: PayloadAction<string | null>) => {
//       state.error = action.payload;
//     },
//     updateFormData: (state, action: PayloadAction<Partial<ProfileFormData>>) => {
//       state.formData = { ...state.formData, ...action.payload };
//     },
//     updateNotifications: (state, action: PayloadAction<Partial<SuperAdminSettingsState["notifications"]>>) => {
//       state.notifications = { ...state.notifications, ...action.payload };
//     },
//     resetFormData: (state) => {
//       if (state.profile) {
//         state.formData = {
//           name: state.profile.name,
//           email: state.profile.email,
//           phone: state.formData.phone,
//           address: state.formData.address,
//           description: state.formData.description,
//         };
//       }
//     },
//     clearState: () => initialState,
//   },
// });

// export const {
//   setProfile,
//   setAdmins,
//   setLoading,
//   setError,
//   updateFormData,
//   updateNotifications,
//   resetFormData,
//   clearState,
// } = superAdminSettingsSlice.actions;

// export default superAdminSettingsSlice.reducer;