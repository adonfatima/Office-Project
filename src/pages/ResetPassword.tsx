import loginphoto from "@/assets/newphoto/login3.svg";
import logo from "@/assets/Logo/LogoMain.svg";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { useResetPasswordMutation } from "@/redux/features/auth/authApi";

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Attempt to get data from navigation state or URL params
  const initialEmail = searchParams.get("email") || location.state?.email || "";
  const initialOtp = searchParams.get("code") || ""; // backend sends 'code', mapped to 'otp'

  const [email, setEmail] = useState(initialEmail);
  const [otp, setOtp] = useState(initialOtp);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const handlePasswordChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    setter(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (!email || !otp || !password) {
      alert("Please fill in all fields (Email, OTP, Password)");
      return;
    }

    try {
      await resetPassword({ email, otp, newPassword: password }).unwrap();
      alert("Password reset successful! You can now login.");
      navigate("/login");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error("Reset password failed:", err);
      const msg = err?.data?.message || err?.error || "Failed to reset password.";
      alert(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-black bg-white">
      <div>
        <div className="w-52 h-20 mb-4">
          <img src={logo} alt="Logo" />
        </div>
        <div className="max-w-5xl w-full flex overflow-hidden">
          {/* Left Side - Image */}
          <div className="hidden md:flex w-1/2 items-center justify-center">
            <img
              src={loginphoto}
              alt="Reset Password"
              className="h-full w-full object-cover rounded-l-xl"
            />
          </div>

          {/* Right Side - Form */}
          <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl text-center lg:text-4xl font-sans mb-2">
                Reset Password
              </h2>
              <p className="text-center">
                Enter the OTP sent to your email and your new password.
              </p>
            </div>

            <div>
              <form className="space-y-4" onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="flex flex-col mb-4">
                  <label htmlFor="email" className="text-black font-sans mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none"
                    required
                  />
                </div>

                {/* OTP Field */}
                <div className="flex flex-col mb-4">
                  <label htmlFor="otp" className="text-black font-sans mb-2">
                    OTP Code
                  </label>
                  <input
                    id="otp"
                    type="text"
                    placeholder="Enter OTP Code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] text-black focus:ring-2 focus:ring-sky-300 outline-none"
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="flex flex-col mb-4">
                  <label
                    htmlFor="password"
                    className="text-black font-sans mb-2"
                  >
                    New Password
                  </label>
                  <div className="relative w-full">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={password}
                      onChange={(e) => handlePasswordChange(e, setPassword)}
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

                {/* Confirm Password Field */}
                <div className="flex flex-col mb-4">
                  <label
                    htmlFor="confirm-password"
                    className="text-black font-sans mb-2"
                  >
                    Confirm Password
                  </label>
                  <div className="relative w-full">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) => handlePasswordChange(e, setConfirmPassword)}
                      className="w-full px-4 py-3 pr-12 rounded-xl bg-[#F5F7FB] text-black placeholder-gray-400 focus:ring-2 focus:ring-sky-300 focus:border-sky-300 outline-none transition-all duration-300 shadow-sm hover:shadow-md"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#2E6FF3] text-white hover:bg-[#0c4dcf] font-sans py-3 rounded-xl transition cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? "Resetting..." : "Reset Password"}
                </button>
              </form>

              <div className="mt-4 text-center">
                <Link to="/login" className="text-[#2A779E] text-sm hover:underline">Back to Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
