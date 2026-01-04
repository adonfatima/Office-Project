import { useState, FormEvent } from "react";
import loginphoto from "@/assets/Image Placeholder (2).png";
import logo from "@/assets/Logo/LogoMain.svg";
import MessageSend from "@/assets/Logo/MessageSend.svg";
import { RxCross2 } from "react-icons/rx";

const AdminForgotPassword = () => {
  const [email, setEmail] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) {
      setIsModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white text-black">
      <div>
        {/* Logo */}
       <div className=" mb-4 flex flex-1 gap-2">
          {" "}
          <img src={logo} alt="" />
          <h1 className="text-[#0250A9] text-2xl font-bold mt-1">Rescue Transit</h1>
        </div>

        <div className="max-w-5xl w-full flex overflow-hidden">
          {/* Left Image */}
          <div className="hidden md:flex w-1/2">
            <img
              src={loginphoto}
              alt="Artist"
              className="h-full w-full object-cover rounded-l-xl"
            />
          </div>

          {/* Right Content */}
          <div className="w-full md:w-1/2 p-10 flex flex-col justify-center gap-6">
            <h2 className="text-3xl font-bold mb-2">Forgot Password</h2>
            <p className="text-gray-600">
              Enter your email and we’ll send you a password reset link.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="font-medium">Email *</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#F5F7FB] px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-400"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#2E6FF3] text-white py-3 rounded-xl hover:bg-[#0c4dcf] transition"
              >
                Send Reset Link
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-2xl w-[380px] text-center relative shadow-xl">
            {/* Close Icon */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            >
              <RxCross2 size={22} />
            </button>

            {/* Icon */}
            <img src={MessageSend} alt="Sent" className="w-20 mx-auto mb-4" />

            {/* Text */}
            <p className="text-gray-700 leading-relaxed">
              We have sent a password reset link successfully to{" "}
              <span className="text-blue-600 font-semibold">{email}</span>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminForgotPassword;
