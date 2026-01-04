import { useState, ChangeEvent, FormEvent } from "react";
import loginphoto from "@/assets/reset.png";
import logo from "@/assets/Logo/LogoMain.svg";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const AdminResetPassword = () => {
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [openModal, setOpenModal] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("⚠ Passwords do not match!");
      return;
    }

    setOpenModal(true);
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const handleConfirmPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value);
  };

  return (
    <div className="min-h-screen flex items-center justify-center text-black bg-white relative">
      {/* Modal */}
      {openModal && (
        <div className="fixed inset-0 bg-[#2D3C5266] bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl p-8 text-center shadow-xl w-[350px]">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-500 p-3 rounded-full">
                ✔
              </div>
            </div>

            <h2 className="font-semibold mb-3">
              Your Password has been Changed Successfully!
            </h2>

            <button
              onClick={() => setOpenModal(false)}
              className="w-full bg-[#2E6FF3] text-white py-3 rounded-xl hover:bg-[#0c4dcf]"
            >
              Back to Login →
            </button>
          </div>
        </div>
      )}

      {/* Page Content */}
      <div>
        <div className="mb-4 flex flex-1 gap-2">
          <img src={logo} alt="" />
          <h1 className="text-[#0250A9] text-2xl font-bold mt-1">Rescue Transit</h1>
        </div>

        <div className="max-w-5xl w-full flex overflow-hidden">
          {/* Left Image */}
          <div className="hidden md:flex w-1/2 items-center justify-center">
            <img
              src={loginphoto}
              alt="artist"
              className="h-full w-full object-cover rounded-l-xl"
            />
          </div>

          {/* Right Form */}
          <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-8">
            <h2 className="text-3xl font-semibold">Reset Password?</h2>
            <p>Please enter a new password & confirm password.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Password */}
              <div>
                <label className="block mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    value={password}
                    onChange={handlePasswordChange}
                    className="bg-[#F5F7FB] w-full px-4 py-3 rounded-xl outline-none"
                  />

                  {password && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-3 text-gray-600"
                    >
                      {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                    </button>
                  )}
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block mb-2">Confirm Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  className="bg-[#F5F7FB] w-full px-4 py-3 rounded-xl outline-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#2E6FF3] text-white hover:bg-[#0c4dcf] font-semibold py-3 rounded-xl cursor-pointer"
              >
                Reset Password
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminResetPassword;
