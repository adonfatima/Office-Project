import signupphoto from "@/assets/log2.png";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import { RegisterRequest } from "@/redux/types/auth.type";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [retypePassword, setRetypePassword] = useState("");
  const [type, setType] = useState<"SHELTER" | "VET">("SHELTER");
  const [shelterName, setShelterName] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showRetypePassword, setShowRetypePassword] = useState(false);

  const navigate = useNavigate();
  const [register, { isLoading }] = useRegisterMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== retypePassword) {
      alert("Passwords do not match");
      return;
    }

    if (!name || !email || !password || !type) {
      alert("Please fill in all required fields");
      return;
    }

    if (type === "SHELTER" && !shelterName) {
      alert("Shelter Name is required for Shelter accounts");
      return;
    }

    const payload: RegisterRequest = {
      name,
      email,
      password,
      type,
      shelterName: type === "SHELTER" ? shelterName : undefined,
    };

    try {
      const response = await register(payload).unwrap();
      if (response.success) {
        alert("Registration successful! Please login.");
        navigate("/login");
      } else {
        alert("Registration failed: " + (response.message || "Unknown error"));
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Registration failed:", err);
      const errorMessage =
        err?.data?.message ||
        err?.error ||
        "Registration failed. Please try again.";
      alert(errorMessage);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-black bg-white">
      <div className="max-w-5xl w-full flex overflow-hidden">
        {/* Left Side - Image */}
        <div className="hidden md:flex w-1/2 items-center justify-center">
          <img
            src={signupphoto}
            className="h-full w-full object-cover rounded-l-xl rounded-r-xl"
            alt="Signup Image"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-4 flex flex-col justify-center space-y-8">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-sans mb-2">
              CREATE ACCOUNT
            </h2>
            <p className="text-start text-black">
              Sign up as a Shelter or Veterinarian to get started.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Account Type */}
            <div className="flex flex-col mb-4">
              <label htmlFor="type" className="text-black font-sans mb-2">
                Account Type
              </label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value as "SHELTER" | "VET")}
                className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none cursor-pointer"
              >
                <option value="SHELTER">Shelter</option>
                <option value="VET">Veterinarian</option>
              </select>
            </div>

            {/* Full Name */}
            <div className="flex flex-col mb-4">
              <label htmlFor="name" className="text-black font-sans mb-2">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none"
                required
              />
            </div>

            {/* Shelter Name (Conditional) */}
            {type === "SHELTER" && (
              <div className="flex flex-col mb-4">
                <label
                  htmlFor="shelterName"
                  className="text-black font-sans mb-2"
                >
                  Shelter Name
                </label>
                <input
                  id="shelterName"
                  type="text"
                  value={shelterName}
                  onChange={(e) => setShelterName(e.target.value)}
                  placeholder="Happy Paws Shelter"
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none"
                  required
                />
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col mb-4">
              <label htmlFor="email" className="text-black font-sans mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none"
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col mb-4">
              <label htmlFor="password" className="text-black font-sans mb-2">
                Password
              </label>

              <div className="relative w-full">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password (min 6 chars)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F5F7FB] text-black placeholder-gray-400 focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                  required
                  minLength={6}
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

            {/* Re-type Password */}
            <div className="flex flex-col mb-4">
              <label
                htmlFor="retypePassword"
                className="text-black font-sans mb-2"
              >
                Re-type Password
              </label>
              <div className="relative w-full">
                <input
                  id="retypePassword"
                  type={showRetypePassword ? "text" : "password"}
                  placeholder="Re-enter your password"
                  value={retypePassword}
                  onChange={(e) => setRetypePassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F5F7FB] text-black placeholder-gray-400 focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                  required
                />

                {retypePassword && (
                  <button
                    type="button"
                    onClick={() => setShowRetypePassword(!showRetypePassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200 focus:outline-none cursor-pointer"
                  >
                    {showRetypePassword ? (
                      <AiOutlineEyeInvisible size={22} />
                    ) : (
                      <AiOutlineEye size={22} />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Register Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#2E6FF3] text-white hover:bg-[#0c4dcf] font-sans py-3 rounded-xl transition cursor-pointer disabled:opacity-50"
            >
              {isLoading ? "creating Account..." : "Register"}
            </button>
          </form>

          {/* Links */}
          <div className="space-y-2 text-center">
            <p className="text-sm text-gray-700">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#2A779E] hover:text-sky-300 ml-1"
              >
                Log In
              </Link>
            </p>
            <p className="text-sm text-gray-700">
              Looking to become a driver?{" "}
              <Link
                to="/driver-register"
                className="text-[#2A779E] hover:text-sky-300 ml-1"
              >
                Apply here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
