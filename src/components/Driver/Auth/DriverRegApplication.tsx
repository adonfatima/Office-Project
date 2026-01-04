// src/components/DriverRegApplication.tsx
import logo from "@/assets/Logo/Dummy.png";
import driverIcon from "@/assets/eeee.png";
import emailIcon from "@/assets/em.png";
import phoneIcon from "@/assets/phone.png";
import passwordIcon from "@/assets/lock.png";
import { useState, useEffect } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, AppRootState } from "@/redux/store";
import { updateBasicInfo } from "@/redux/features/driver/driverRegSlice";

const DriverRegApplication = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  // Get form data from Redux
  const { formData } = useSelector((state: AppRootState) => state.driverRegistration);
  
  const [showPassword, setShowPassword] = useState(false);
  const [localFormData, setLocalFormData] = useState({
    driverName: "",
    email: "",
    phoneNumber: "",
    password: "",
    state: "",
    address: ""
  });

  const [formErrors, setFormErrors] = useState({
    phoneNumber: ""
  });

  // Initialize local state from Redux when component mounts
  useEffect(() => {
    if (formData) {
      setLocalFormData({
        driverName: formData.name || "",
        email: formData.email || "",
        phoneNumber: formData.phone || "",
        password: formData.password || "",
        state: formData.state || "",
        address: formData.address || ""
      });
    }
  }, [formData]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    
    // Remove all non-digit characters including +, spaces, parentheses, hyphens
    const digitsOnly = rawValue.replace(/\D/g, '');
    
    setLocalFormData(prev => ({
      ...prev,
      phoneNumber: digitsOnly
    }));
    
    // Clear error when user types
    if (formErrors.phoneNumber) {
      setFormErrors(prev => ({ ...prev, phoneNumber: "" }));
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Special handling for phone input
    if (name === 'phoneNumber') {
      handlePhoneChange(e as React.ChangeEvent<HTMLInputElement>);
      return;
    }
    
    setLocalFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset errors
    setFormErrors({ phoneNumber: "" });
    
    // Validate form
    if (!localFormData.driverName || !localFormData.email || !localFormData.phoneNumber || 
        !localFormData.password || !localFormData.state || !localFormData.address) {
      alert("Please fill in all required fields");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(localFormData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    // Validate password length
    if (localFormData.password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    // Validate phone number - MUST be digits only, 10-15 digits
    const phoneDigits = localFormData.phoneNumber;
    
    // Check if it contains only digits
    if (!/^\d+$/.test(phoneDigits)) {
      setFormErrors(prev => ({ 
        ...prev, 
        phoneNumber: "Phone number must contain only digits (no + sign, spaces, or dashes)" 
      }));
      alert("Phone number must contain only digits (no + sign, spaces, or dashes)");
      return;
    }
    
    // Check length
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setFormErrors(prev => ({ 
        ...prev, 
        phoneNumber: "Phone number must be 10-15 digits" 
      }));
      alert("Phone number must be 10-15 digits");
      return;
    }
    
    // Debug: Show what will be sent
    console.log("Submitting phone number:", phoneDigits);
    console.log("Is digits only?", /^\d+$/.test(phoneDigits));
    console.log("Has + sign?", phoneDigits.includes('+'));
    
    // Dispatch to Redux store
    dispatch(updateBasicInfo({
      email: localFormData.email,
      password: localFormData.password,
      name: localFormData.driverName,
      phone: phoneDigits, // This should be digits only
      address: localFormData.address,
      state: localFormData.state
    }));
    
    // Navigate to next step
    navigate("/driver-register-documents");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <img src={logo} alt="Rescue Transit" className="h-12" />
          <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your Account</h1>
            <p className="text-gray-600">Join our network and start rescuing and transporting animals safely</p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-sm text-gray-400">Documents</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-sm text-gray-400">Training</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-sm text-gray-400">Review</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleContinue} className="space-y-6">
            {/* Account Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
              <div className="relative">
                <img src={driverIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
                <select
                  name="accountType"
                  value="Driver"
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none"
                  disabled
                >
                  <option value="Driver">Driver</option>
                </select>
              </div>
            </div>

            {/* Driver Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Driver Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="driverName"
                  value={localFormData.driverName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <img src={emailIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={localFormData.email}
                    onChange={handleInputChange}
                    placeholder="jason_smith@gmail.com"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Phone Number and Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <img src={phoneIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
                  <input
                    type="text" // Changed from "tel" to "text" to avoid browser auto-formatting
                    name="phoneNumber"
                    value={localFormData.phoneNumber}
                    onChange={handlePhoneChange}
                    placeholder="1234567890"
                    required
                    maxLength={15}
                    minLength={10}
                    className={`w-full pl-12 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none ${
                      formErrors.phoneNumber 
                        ? "border-red-300 bg-red-50" 
                        : "border-gray-200 bg-[#F5F7FB]"
                    }`}
                  />
                </div>
                {formErrors.phoneNumber && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.phoneNumber}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Enter digits only (no + sign, spaces, or dashes). 10-15 digits required.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <img src={passwordIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={localFormData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className="w-full pl-12 pr-12 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
                  />
                  {localFormData.password && (
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* State and Address */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State <span className="text-red-500">*</span>
                </label>
                <select
                  name="state"
                  value={localFormData.state}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none"
                >
                  <option value="">Select your state</option>
                  <option value="AL">Alabama</option>
                  <option value="AK">Alaska</option>
                  <option value="AZ">Arizona</option>
                  <option value="AR">Arkansas</option>
                  <option value="CA">California</option>
                  <option value="CO">Colorado</option>
                  <option value="CT">Connecticut</option>
                  <option value="DE">Delaware</option>
                  <option value="FL">Florida</option>
                  <option value="GA">Georgia</option>
                  <option value="HI">Hawaii</option>
                  <option value="ID">Idaho</option>
                  <option value="IL">Illinois</option>
                  <option value="IN">Indiana</option>
                  <option value="IA">Iowa</option>
                  <option value="KS">Kansas</option>
                  <option value="KY">Kentucky</option>
                  <option value="LA">Louisiana</option>
                  <option value="ME">Maine</option>
                  <option value="MD">Maryland</option>
                  <option value="MA">Massachusetts</option>
                  <option value="MI">Michigan</option>
                  <option value="MN">Minnesota</option>
                  <option value="MS">Mississippi</option>
                  <option value="MO">Missouri</option>
                  <option value="MT">Montana</option>
                  <option value="NE">Nebraska</option>
                  <option value="NV">Nevada</option>
                  <option value="NH">New Hampshire</option>
                  <option value="NJ">New Jersey</option>
                  <option value="NM">New Mexico</option>
                  <option value="NY">New York</option>
                  <option value="NC">North Carolina</option>
                  <option value="ND">North Dakota</option>
                  <option value="OH">Ohio</option>
                  <option value="OK">Oklahoma</option>
                  <option value="OR">Oregon</option>
                  <option value="PA">Pennsylvania</option>
                  <option value="RI">Rhode Island</option>
                  <option value="SC">South Carolina</option>
                  <option value="SD">South Dakota</option>
                  <option value="TN">Tennessee</option>
                  <option value="TX">Texas</option>
                  <option value="UT">Utah</option>
                  <option value="VT">Vermont</option>
                  <option value="VA">Virginia</option>
                  <option value="WA">Washington</option>
                  <option value="WV">West Virginia</option>
                  <option value="WI">Wisconsin</option>
                  <option value="WY">Wyoming</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="address"
                  value={localFormData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your address"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
                />
              </div>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              className="w-full bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition flex items-center justify-center gap-2"
            >
              Continue
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <Link to="/driver-login" className="text-[#2E6FF3] hover:text-[#0c4dcf] font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DriverRegApplication;



// import logo from "@/assets/Logo/Dummy.png";
// import driverIcon from "@/assets/eeee.png";
// import emailIcon from "@/assets/em.png";
// import phoneIcon from "@/assets/phone.png";
// import passwordIcon from "@/assets/lock.png";
// import { useState } from "react";
// import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
// import { Link, useNavigate } from "react-router-dom";

// const DriverRegApplication = () => {
//   const navigate = useNavigate();
//   const [showPassword, setShowPassword] = useState(false);
//   const [formData, setFormData] = useState({
//     accountType: "Driver",
//     driverName: "",
//     email: "",
//     phoneNumber: "",
//     password: "",
//     state: "",
//     address: ""
//   });

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleContinue = (e: React.FormEvent) => {
//     e.preventDefault();
//     navigate("/driver-register-documents");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8 px-4">
//       <div className="w-full max-w-2xl">
//         {/* Logo */}
//         <div className="flex items-center justify-center mb-8">
//           <img src={logo} alt="Rescue Transit" className="h-12" />
//           <span className="text-2xl font-bold text-[#2E6FF3] ml-2">Rescue Transit</span>
//         </div>

//         {/* Main Card */}
//         <div className="bg-white rounded-2xl shadow-lg p-8">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <h1 className="text-3xl font-bold text-gray-900 mb-2">Create your Account</h1>
//             <p className="text-gray-600">Join our network and start rescuing and transporting animals safely</p>
//           </div>

//           {/* Progress Steps */}
//           <div className="flex items-center justify-between mb-8">
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                 </svg>
//               </div>
//               <span className="text-sm text-gray-400">Documents</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
//                 </svg>
//               </div>
//               <span className="text-sm text-gray-400">Training</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-gray-300 mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 mb-2">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
//                 </svg>
//               </div>
//               <span className="text-sm text-gray-400">Review</span>
//             </div>
//           </div>

//           {/* Form */}
//           <form onSubmit={handleContinue} className="space-y-6">
//             {/* Account Type */}
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Account Type</label>
//               <div className="relative">
//                 <img src={driverIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
//                 <select
//                   name="accountType"
//                   value={formData.accountType}
//                   onChange={handleInputChange}
//                   className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none"
//                 >
//                   <option value="Driver">Driver</option>
//                   <option value="Shelter Admin">Shelter Admin</option>
//                   <option value="Rescue Admin">Rescue Admin</option>
//                 </select>
//               </div>
//             </div>

//             {/* Driver Name and Email */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Driver Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="driverName"
//                   value={formData.driverName}
//                   onChange={handleInputChange}
//                   placeholder="John Doe"
//                   required
//                   className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Email address <span className="text-red-500">*</span>
//                 </label>
//                 <div className="relative">
//                   <img src={emailIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
//                   <input
//                     type="email"
//                     name="email"
//                     value={formData.email}
//                     onChange={handleInputChange}
//                     placeholder="jason_smith@gmail.com"
//                     required
//                     className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Phone Number and Password */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Phone Number <span className="text-red-500">*</span>
//                 </label>
//                 <div className="relative">
//                   <img src={phoneIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
//                   <input
//                     type="tel"
//                     name="phoneNumber"
//                     value={formData.phoneNumber}
//                     onChange={handleInputChange}
//                     placeholder="(+1) 246 134 789"
//                     required
//                     className="w-full pl-12 pr-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
//                   />
//                 </div>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Password <span className="text-red-500">*</span>
//                 </label>
//                 <div className="relative">
//                   <img src={passwordIcon} alt="" className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" />
//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     value={formData.password}
//                     onChange={handleInputChange}
//                     placeholder="••••••••"
//                     required
//                     className="w-full pl-12 pr-12 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
//                   />
//                   {formData.password && (
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                     >
//                       {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>

//             {/* State and Address */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   State <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   name="state"
//                   value={formData.state}
//                   onChange={handleInputChange}
//                   required
//                   className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none appearance-none"
//                 >
//                   <option value="">Select your state</option>
//                   <option value="CA">California</option>
//                   <option value="TX">Texas</option>
//                   <option value="FL">Florida</option>
//                   <option value="NY">New York</option>
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Address <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleInputChange}
//                   placeholder="Enter your address"
//                   required
//                   className="w-full px-4 py-3 rounded-xl bg-[#F5F7FB] border border-gray-200 focus:ring-2 focus:ring-[#2E6FF3] focus:border-transparent outline-none"
//                 />
//               </div>
//             </div>

//             {/* Continue Button */}
//             <button
//               type="submit"
//               className="w-full bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition flex items-center justify-center gap-2"
//             >
//               Continue
//               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//               </svg>
//             </button>
//           </form>

//           {/* Login Link */}
//           <p className="text-center text-sm text-gray-600 mt-6">
//             Already have an account?{" "}
//             <Link to="/driver-login" className="text-[#2E6FF3] hover:text-[#0c4dcf] font-medium">
//               Sign In
//             </Link>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DriverRegApplication;