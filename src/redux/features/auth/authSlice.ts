// src/redux/features/auth/authSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { User, TAuth, LoginResponse, Shelter } from "@/redux/types/auth.type";
import { authApi } from "./authApi";
import { AppRootState } from "@/redux/store";

interface DecodedToken {
  sub: string;
  email: string;
  role: string;
  exp: number;
  iat: number;
  name?: string; // Add name if it exists in token
}

const initialState: TAuth = {
  user: null,
  token: null,
  shelter: null,
};

const decodeToken = (token: string): User | null => {
  try {
    const decoded = jwtDecode<DecodedToken>(token);
    return {
      id: decoded.sub,
      email: decoded.email,
      role: decoded.role,
      name: decoded.name || "", // Provide default value
    };
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (
      state,
      action: PayloadAction<{ user: User; token: string; shelter?: Shelter }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.shelter = action.payload.shelter || null;
      Cookies.set("token", action.payload.token, { expires: 1 });
      localStorage.setItem("user", JSON.stringify(action.payload.user));
      if (action.payload.shelter) {
        localStorage.setItem("shelter", JSON.stringify(action.payload.shelter));
      }
    },
    logOut: (state) => {
      state.user = null;
      state.token = null;
      state.shelter = null;
      Cookies.remove("token");
      localStorage.removeItem("user");
      localStorage.removeItem("shelter");
    },
    loadUserFromStorage: (state) => {
      const token = Cookies.get("token");
      const userStr = localStorage.getItem("user");
      const shelterStr = localStorage.getItem("shelter");

      if (token && userStr) {
        try {
          const user = JSON.parse(userStr);
          const shelter = shelterStr ? JSON.parse(shelterStr) : null;
          state.user = user;
          state.token = token;
          state.shelter = shelter;
        } catch (error) {
          console.error("Error loading user from storage:", error);
          // Clear corrupted data
          Cookies.remove("token");
          localStorage.removeItem("user");
          localStorage.removeItem("shelter");
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, { payload }: PayloadAction<LoginResponse>) => {
        if (payload.data.token?.accessToken) {
          const token = payload.data.token.accessToken;
          const decodedUser = decodeToken(token);

          if (decodedUser) {
            // Combine decoded user with API user data
            const user = {
              ...decodedUser,
              ...payload.data.user, // This will override with API data including name
            };

            state.user = user;
            state.token = token;
            state.shelter = payload.data.shelter || null;

            Cookies.set("token", token, { expires: 1 });
            localStorage.setItem("user", JSON.stringify(user));
            if (payload.data.shelter) {
              localStorage.setItem(
                "shelter",
                JSON.stringify(payload.data.shelter)
              );
            }
          }
        }
      }
    );
    builder.addMatcher(
      authApi.endpoints.register.matchFulfilled,
      (state, { payload }) => {
        if (payload.data.user) {
          state.user = payload.data.user;
          state.shelter = payload.data.shelter || null;

          localStorage.setItem("user", JSON.stringify(payload.data.user));
          if (payload.data.shelter) {
            localStorage.setItem(
              "shelter",
              JSON.stringify(payload.data.shelter)
            );
          }
        }
      }
    );
  },
});

export const { setUser, logOut, loadUserFromStorage } = authSlice.actions;
export default authSlice.reducer;

export const useCurrentToken = (state: AppRootState) => state.auth.token;
export const useCurrentUser = (state: AppRootState) => state.auth.user;
export const useCurrentShelter = (state: AppRootState) => state.auth.shelter;

// import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { jwtDecode } from "jwt-decode";
// import Cookies from "js-cookie";
// import { User, TAuth, LoginResponse } from "@/redux/types/auth.type";
// import { authApi } from "./authApi";
// import { AppRootState } from "@/redux/store";

// interface DecodedToken {
//   id: string;
//   name: string;
//   email: string;
//   role: "admin" | "client" | "distributor" | "accountant";
//   exp: number;
//   iat: number;
// }

// const initialState: TAuth = {
//   user: null,
//   token: null,
// };

// const decodeToken = (token: string): User | null => {
//   try {
//     const decoded = jwtDecode<DecodedToken>(token);
//     return {
//       id: decoded.id,
//       name: decoded.name,
//       email: decoded.email,
//       role: decoded.role,
//     };
//   } catch (error) {
//     console.error("Error decoding token:", error);
//     return null;
//   }
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     setUser: (state, action: PayloadAction<{ user: User; token: string }>) => {
//       state.user = action.payload.user;
//       state.token = action.payload.token;
//       Cookies.set("token", action.payload.token, { expires: 1 });
//     },
//     logOut: (state) => {
//       state.user = null;
//       state.token = null;
//       Cookies.remove("token");
//       localStorage.removeItem("user");
//     },
//     loadUserFromToken: (state) => {
//       const token = Cookies.get("token");
//       if (token) {
//         const user = decodeToken(token);
//         if (user) {
//           state.user = user;
//           state.token = token;
//         }
//       }
//     },
//   },
//   extraReducers: (builder) => {
//     builder.addMatcher(
//       authApi.endpoints.login.matchFulfilled,
//       (state, { payload }: PayloadAction<LoginResponse>) => {
//         const user = decodeToken(payload.data.accessToken);
//         if (user) {
//           state.user = user;
//           state.token = payload.data.accessToken;
//           Cookies.set("token", payload.data.accessToken, { expires: 1 });
//           localStorage.setItem("user", JSON.stringify(user));
//         }
//       }
//     );
//     builder.addMatcher(
//       authApi.endpoints.register.matchFulfilled,
//       (state, { payload }) => {
//         state.user = payload.data;
//       }
//     );
//   },
// });

// export const { setUser, logOut, loadUserFromToken } = authSlice.actions;
// export default authSlice.reducer;

// export const useCurrentToken = (state: AppRootState) => state.auth.token;
// export const useCurrentUser = (state: AppRootState) => state.auth.user;
