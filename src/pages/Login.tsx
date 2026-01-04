// src/pages/Login.tsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/redux/hooks/redux-hook";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { LoginResponse } from "@/redux/types/auth.type";

import photo from "@/assets/Logo/Photo1.svg";
import logo from "@/assets/Logo/LogoMain.svg";

import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link } from "react-router-dom";
import { setUser } from "@/redux/features/auth/authSlice";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    try {
      const response: LoginResponse = await login({ email, password }).unwrap();

      if (response.success && response.data?.token?.accessToken) {
        const token = response.data.token.accessToken;
        const user = response.data.user;
        const shelter = response.data.shelter;
        const role = response.data.role || user?.role;

        // Save user data to Redux state
        dispatch(
          setUser({
            user: user!,
            token,
            shelter: shelter || undefined,
          })
        );

        const isApproved = response.data.isApproved;

        if (isApproved === false) {
          if (role?.toUpperCase() === 'DRIVER') {
            navigate("/driver-application-submitted");
            return;
          } else {
            alert("Your account is currently pending approval. Please contact support or wait for admin approval.");
            return;
          }
        }

        // Role-based redirection
        const roleUpper = role?.toUpperCase();

        switch (roleUpper) {
          case "SUPER_ADMIN":
            navigate("/superadmin-dashboard");
            break;
          case "SHELTER_ADMIN":
            navigate("/shelter-dashboard");
            break;
          case "VETERINARIAN":
            navigate("/vet-dashboard");
            break;
          case "DRIVER":
            navigate("/driver-dashboard");
            break;
          default:
            alert(`Unknown role: ${role}. Redirecting to default dashboard.`);
            navigate("/");
        }
      } else {
        alert("Login failed: Invalid response from server");
      }
    } catch (err: any) {
      console.error("Login failed:", err);
      const errorMessage =
        err?.data?.message ||
        err?.error ||
        err?.message ||
        "Login failed. Please check your credentials.";
      alert(errorMessage);
    }
  };

  // Check if user is already logged in (optional)
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        const role = user.role?.toUpperCase();

        // Redirect based on role if already logged in
        switch (role) {
          case "SUPER_ADMIN":
            navigate("/superadmin-dashboard");
            break;
          case "SHELTER_ADMIN":
            navigate("/shelter-dashboard");
            break;
          case "VETERINARIAN":
            navigate("/vet-dashboard");
            break;
          case "DRIVER":
            navigate("/driver-dashboard");
            break;
        }
      } catch (error) {
        console.error("Error parsing stored user:", error);
        // Clear invalid data
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center text-black bg-white">
      <div>
        <div className="mb-4 flex flex-1 gap-2">
          <img src={logo} alt="Rescue Transit Logo" />
          <h1 className="text-[#0250A9] text-2xl font-bold mt-1">
            Rescue Transit
          </h1>
        </div>
        <div className="max-w-5xl w-full flex overflow-hidden">
          {/* Left Side - Image */}
          <div className="hidden md:flex w-1/2 items-center justify-center">
            <img
              src={photo}
              alt="Rescue Transit"
              className="h-full w-full object-cover rounded-l-xl"
            />
          </div>

          {/* Right Side - Form */}
          <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-sans mb-2">
                Login to Rescue Transit
              </h2>
              <p className="text-center">AI-Powered Logistics Platform</p>
            </div>

            <div>
              <form className="space-y-4" onSubmit={handleSubmit}>
                {/* Email */}
                <div className="flex flex-col mb-4">
                  <label htmlFor="email" className="text-black font-sans mb-2">
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jason_smith@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none"
                  />
                </div>

                {/* Password */}
                <div className="flex flex-col mb-4">
                  <label
                    htmlFor="password"
                    className="text-black font-sans mb-2"
                  >
                    Password
                  </label>

                  <div className="relative w-full">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F5F7FB] text-black placeholder-gray-400 focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                    />

                    {/* Show eye only if password is not empty */}
                    {password && (
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200 focus:outline-none cursor-pointer"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <AiOutlineEyeInvisible size={22} />
                        ) : (
                          <AiOutlineEye size={22} />
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="flex justify-end items-center text-end">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-[#2A779E] mt-4 text-center hover:text-[#1e5a7a] transition-colors"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#2E6FF3] text-white hover:bg-[#0c4dcf] font-sans py-3 rounded-xl transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Signing In..." : "Sign In"}
                </button>
              </form>
            </div>

            {/* Register Link */}
            <div>
              <p className="text-sm text-gray-700 mt-4 text-center">
                Don't have an account?
                <Link
                  to="/signup"
                  className="text-[#2A779E] hover:text-sky-300 ml-1 transition-colors"
                >
                  Register
                </Link>
              </p>
              <p className="text-sm text-gray-700 mt-2 text-center">
                Are you a Driver?
                <Link
                  to="/driver-login"
                  className="text-[#2A779E] hover:text-sky-300 ml-1 transition-colors"
                >
                  Login Here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
