import logo from "@/assets/Logo/LogoMain.svg";
import { Link } from "react-router-dom";

const DriverAccountApproved = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <img src={logo} alt="Rescue Transit" className="h-12" />
          <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Account Approved!</h1>
            <p className="text-gray-600 text-lg mb-8">
              Congratulations! Your driver account has been approved. You can now access your dashboard and start accepting transport requests.
            </p>
          </div>

          <div className="flex flex-col gap-4 max-w-sm mx-auto">
            <Link
              to="/driver-login"
              className="w-full bg-[#2E6FF3] text-white font-semibold py-3 rounded-xl hover:bg-[#1a5ce0] transition flex items-center justify-center gap-2"
            >
              Go to Driver Login
            </Link>
            <Link
              to="/"
              className="w-full bg-white border border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverAccountApproved;