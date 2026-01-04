import photo from "@/assets/Logo/Photo1.svg";
import logo from "@/assets/Logo/LogoMain.svg";
import { useState, useEffect } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/redux/hooks/redux-hook";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { setUser } from "@/redux/features/auth/authSlice";
import { LoginResponse } from "@/redux/types/auth.type";

const DriverLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    try {
      const response: LoginResponse = await login({ email, password }).unwrap();

      if (response.success && response.data?.token?.accessToken) {
        const token = response.data.token.accessToken;
        const user = response.data.user;
        const role = response.data.role || user?.role;

        // Check if user is actually a driver
        if (role?.toUpperCase() !== "DRIVER") {
          alert(
            "This login page is for Drivers only. Please use the main login page."
          );
          return;
        }

        dispatch(
          setUser({
            user: user!,
            token,
          })
        );

        const isApproved = response.data.isApproved;

        if (isApproved === false) {
          navigate("/driver-application-submitted");
          return;
        }

        navigate("/driver-dashboard");
      } else {
        alert("Login failed: Invalid response");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Login failed:", err);
      const errorMessage =
        err?.data?.message ||
        err?.error ||
        "Login failed. Please check your credentials.";
      alert(errorMessage);
    }
  };

  // Check if already logged in as driver
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        if (user.role?.toUpperCase() === "DRIVER") {
          navigate("/driver-dashboard");
        }
      } catch (e) {
        console.error("Login failed:", e);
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
              alt="Driver Logistics"
              className="h-full w-full object-cover rounded-l-xl"
            />
          </div>

          {/* Right Side - Form */}
          <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl text-center md:text-3xl lg:text-4xl font-sans mb-2">
                Driver Login
              </h2>
              <p className="text-center">Access your transport dashboard</p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="flex flex-col mb-4">
                <label htmlFor="email" className="text-black font-sans mb-2">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jason_smith@gmail.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none"
                  required
                />
              </div>

              <div className="flex flex-col mb-4">
                <label htmlFor="password" className="text-black font-sans mb-2">
                  Password
                </label>
                <div className="relative w-full">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F5F7FB] text-black placeholder-gray-400 focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                    required
                  />
                  {password && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200 focus:outline-none cursor-pointer"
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

              <div className="flex justify-end items-center text-end">
                <Link
                  to="/forgot-password"
                  className="text-sm text-[#2A779E] mt-4 text-center hover:text-sky-600"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#2E6FF3] text-white hover:bg-[#0c4dcf] font-sans py-3 rounded-xl transition cursor-pointer disabled:opacity-50"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </button>
            </form>

            <div className="space-y-2">
              <p className="text-sm text-gray-700 text-center">
                Don't have a driver account?
                <Link
                  to="/driver-register"
                  className="text-[#2A779E] hover:text-sky-300 ml-1 font-medium"
                >
                  Apply to Drive
                </Link>
              </p>
              <p className="text-sm text-gray-700 text-center">
                Are you a Shelter or Vet?
                <Link
                  to="/login"
                  className="text-[#2A779E] hover:text-sky-300 ml-1 font-medium"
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

export default DriverLogin;
