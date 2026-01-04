// src/components/DriverRegTraining.tsx
import logo from "@/assets/Logo/LogoMain.svg";
import videoThumbnail from "@/assets/vdo.png";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, AppRootState } from "@/redux/store";
import { completeTraining, goToNextStep, goToPreviousStep } from "@/redux/features/driver/driverRegSlice";

const DriverRegTraining = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  const { formData } = useSelector((state: AppRootState) => state.driverRegistration);
  
  const [completedTopics, setCompletedTopics] = useState<number[]>([]);
  const [trainingConfirmed, setTrainingConfirmed] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [formErrors, setFormErrors] = useState({
    training: "",
    confirmation: ""
  });

  const trainingTopics = [
    "General Topics",
    "Safe handling and loading of animals.",
    "Recognizing signs of animal distress.",
    "Vehicle safety checks and maintenance.",
    "Professional conduct and customer service.",
    "Emergency response procedures."
  ];

  // Initialize from Redux if data exists
  useEffect(() => {
    if (formData.trainingCompleted) {
      // If training was already completed, check all topics
      setCompletedTopics([0, 1, 2, 3, 4, 5]);
    }
    if (formData.trainingConfirmed) {
      setTrainingConfirmed(true);
    }
  }, [formData]);

  const toggleTopic = (index: number) => {
    if (completedTopics.includes(index)) {
      setCompletedTopics(completedTopics.filter(i => i !== index));
    } else {
      setCompletedTopics([...completedTopics, index]);
    }
    // Clear training error when topic is toggled
    if (formErrors.training) {
      setFormErrors(prev => ({ ...prev, training: "" }));
    }
  };

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
    // Simulate video progress
    const interval = setInterval(() => {
      setVideoProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsVideoPlaying(false);
          // Auto-complete all topics when video finishes
          if (completedTopics.length !== trainingTopics.length) {
            setCompletedTopics([0, 1, 2, 3, 4, 5]);
          }
          return 100;
        }
        return prev + 10;
      });
    }, 1000);
  };

  const handleConfirmationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const confirmed = e.target.checked;
    setTrainingConfirmed(confirmed);
    // Clear confirmation error when checkbox changes
    if (formErrors.confirmation) {
      setFormErrors(prev => ({ ...prev, confirmation: "" }));
    }
  };

  const validateForm = () => {
    const errors = {
      training: "",
      confirmation: ""
    };
    
    let isValid = true;
    
    // Validate all topics are completed
    const allTopicsCompleted = completedTopics.length === trainingTopics.length;
    if (!allTopicsCompleted) {
      errors.training = "Please complete all training topics";
      isValid = false;
    }
    
    // Validate confirmation checkbox
    if (!trainingConfirmed) {
      errors.confirmation = "Please confirm you have watched and understood the training";
      isValid = false;
    }
    
    setFormErrors(errors);
    return isValid;
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      alert("Please complete all training requirements");
      return;
    }
    
    // Dispatch training completion to Redux
    dispatch(completeTraining({
      trainingCompleted: true,
      trainingConfirmed: true
    }));
    
    // Navigate to review page
    dispatch(goToNextStep());
    navigate("/driver-submit-application");
  };

  const handleBack = () => {
    dispatch(goToPreviousStep());
    navigate("/driver-register-documents");
  };

  const allTopicsCompleted = completedTopics.length === trainingTopics.length;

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
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Documents</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
            <div className="flex flex-col items-center flex-1">
              <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-sm font-medium text-[#2E6FF3]">Training</span>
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

          {/* Content */}
          <form onSubmit={handleNext} className="space-y-6">
            {/* Required Training Section */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Required Training</h2>
              <p className="text-sm text-gray-600 mb-4">
                Complete the training video to learn ethical transport safety and state-specific regulations
              </p>

              {/* Video Thumbnail */}
              <div className="relative rounded-xl overflow-hidden mb-6">
                <img 
                  src={videoThumbnail} 
                  alt="Training Video" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                  <div className="text-white text-center">
                    <button
                      type="button"
                      onClick={handleVideoPlay}
                      className="w-16 h-16 bg-[#2E6FF3] rounded-full flex items-center justify-center mx-auto mb-2 cursor-pointer hover:bg-[#0c4dcf] transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2E6FF3]"
                    >
                      {isVideoPlaying ? (
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                        </svg>
                      )}
                    </button>
                    <p className="text-sm font-medium">
                      {isVideoPlaying 
                        ? `${Math.floor(videoProgress / 100 * 30)}:00 / 30:00 minutes`
                        : "0:00 / 30:00 minutes"}
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 px-3 py-1 rounded-lg text-white text-sm">
                  {videoProgress}% Complete
                </div>
                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-700">
                  <div 
                    className="h-full bg-[#2E6FF3] transition-all duration-300"
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
              </div>

              {/* Training Topics Covered */}
              <div className={`border rounded-xl p-6 ${
                formErrors.training ? "border-red-300 bg-red-50" : "border-gray-200"
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Training Topics Covered</h3>
                  <span className="text-sm text-gray-500">
                    {completedTopics.length}/{trainingTopics.length} completed
                  </span>
                </div>
                {formErrors.training && (
                  <p className="text-sm text-red-600 mb-3">{formErrors.training}</p>
                )}
                <div className="space-y-3">
                  {trainingTopics.map((topic, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleTopic(index)}
                        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[#2E6FF3] ${
                          completedTopics.includes(index)
                            ? "bg-[#2E6FF3] border-[#2E6FF3]"
                            : "border-gray-300 hover:border-[#2E6FF3]"
                        }`}
                      >
                        {completedTopics.includes(index) && (
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </button>
                      <span className={`text-sm ${index === 0 ? "font-semibold text-gray-900" : "text-gray-600"}`}>
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Success Message */}
            {allTopicsCompleted && videoProgress === 100 && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-green-700">
                  You have successfully completed the training video. Please confirm your understanding below.
                </p>
              </div>
            )}

            {/* Confirmation Checkbox */}
            <div className={`border rounded-xl p-4 flex items-start gap-3 ${
              formErrors.confirmation ? "border-red-300 bg-red-50" : "border-gray-200"
            }`}>
              <input 
                type="checkbox" 
                id="confirmation"
                checked={trainingConfirmed}
                onChange={handleConfirmationChange}
                className="mt-1 w-4 h-4 text-[#2E6FF3] border-gray-300 rounded focus:ring-[#2E6FF3] cursor-pointer"
              />
              <label htmlFor="confirmation" className="text-sm text-gray-600 cursor-pointer">
                I confirm that I have watched and understood the complete training video, including all safety protocols, animal handling procedures and state-specific regulations for animal transport.
              </label>
            </div>
            {formErrors.confirmation && (
              <p className="text-sm text-red-600 -mt-3">{formErrors.confirmation}</p>
            )}

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 bg-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-300 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={!allTopicsCompleted || !trainingConfirmed}
                className="flex-1 bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2E6FF3]"
              >
                Next
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DriverRegTraining;












// import logo from "@/assets/Logo/LogoMain.svg";
// import videoThumbnail from "@/assets/vdo.png";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const  DriverRegTraining = () => {
//   const navigate = useNavigate();
//   const [completedTopics, setCompletedTopics] = useState<number[]>([]);

//   const trainingTopics = [
//     "General Topics",
//     "Safe handling and loading of animals.",
//     "Recognizing signs of animal distress.",
//     "Vehicle safety checks and maintenance.",
//     "Professional conduct and customer service.",
//     "Emergency response procedures."
//   ];

//   const toggleTopic = (index: number) => {
//     if (completedTopics.includes(index)) {
//       setCompletedTopics(completedTopics.filter(i => i !== index));
//     } else {
//       setCompletedTopics([...completedTopics, index]);
//     }
//   };

//   const handleNext = (e: React.FormEvent) => {
//     e.preventDefault();
//     navigate("/driver-submit-application"); // Updated navigation path
//   };

//   const handleBack = () => {
//     navigate("/driver-register-documents");
//   };

//   const allTopicsCompleted = completedTopics.length === trainingTopics.length;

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
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Application</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Documents</span>
//             </div>
//             <div className="flex-1 h-0.5 bg-[#2E6FF3] mx-2" />
//             <div className="flex flex-col items-center flex-1">
//               <div className="w-12 h-12 rounded-full bg-[#2E6FF3] flex items-center justify-center text-white mb-2">
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
//                 </svg>
//               </div>
//               <span className="text-sm font-medium text-[#2E6FF3]">Training</span>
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

//           {/* Content */}
//           <form onSubmit={handleNext} className="space-y-6">
//             {/* Required Training Section */}
//             <div>
//               <h2 className="text-xl font-semibold text-gray-900 mb-2">Required Training</h2>
//               <p className="text-sm text-gray-600 mb-4">
//                 Complete the training video to learn ethical transport safety and state - specific regulations
//               </p>

//               {/* Video Thumbnail */}
//               <div className="relative rounded-xl overflow-hidden mb-6">
//                 <img 
//                   src={videoThumbnail} 
//                   alt="Training Video" 
//                   className="w-full h-64 object-cover"
//                 />
//                 <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
//                   <div className="text-white text-center">
//                     <div className="w-16 h-16 bg-[#2E6FF3] rounded-full flex items-center justify-center mx-auto mb-2 cursor-pointer hover:bg-[#0c4dcf] transition">
//                       <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
//                         <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
//                       </svg>
//                     </div>
//                     <p className="text-sm font-medium">0:00 / 30:00 minutes</p>
//                   </div>
//                 </div>
//                 <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 px-3 py-1 rounded-lg text-white text-sm">
//                   0% Complete
//                 </div>
//               </div>

//               {/* Training Topics Covered */}
//               <div className="border border-gray-200 rounded-xl p-6">
//                 <h3 className="font-semibold text-gray-900 mb-4">Training Topics Covered</h3>
//                 <div className="space-y-3">
//                   {trainingTopics.map((topic, index) => (
//                     <div key={index} className="flex items-start gap-3">
//                       <button
//                         type="button"
//                         onClick={() => toggleTopic(index)}
//                         className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition cursor-pointer ${
//                           completedTopics.includes(index)
//                             ? "bg-[#2E6FF3] border-[#2E6FF3]"
//                             : "border-gray-300 hover:border-[#2E6FF3]"
//                         }`}
//                       >
//                         {completedTopics.includes(index) && (
//                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
//                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                           </svg>
//                         )}
//                       </button>
//                       <span className={`text-sm ${index === 0 ? "font-semibold text-gray-900" : "text-gray-600"}`}>
//                         {topic}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Success Message */}
//             {allTopicsCompleted && (
//               <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
//                 <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
//                   <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                 </svg>
//                 <p className="text-sm text-green-700">
//                   You have successfully completed the training video. Please confirm your understanding below.
//                 </p>
//               </div>
//             )}

//             {/* Confirmation Checkbox */}
//             <div className="border border-gray-200 rounded-xl p-4 flex items-start gap-3">
//               <input 
//                 type="checkbox" 
//                 id="confirmation"
//                 required
//                 className="mt-1 w-4 h-4 text-[#2E6FF3] border-gray-300 rounded focus:ring-[#2E6FF3] cursor-pointer"
//               />
//               <label htmlFor="confirmation" className="text-sm text-gray-600 cursor-pointer">
//                 I confirm that I have watched and understood the complete training video, including all safety protocols, animal handling procedures and state-specific regulations for animal transport.
//               </label>
//             </div>

//             {/* Buttons */}
//             <div className="flex gap-4 pt-4">
//               <button
//                 type="button"
//                 onClick={handleBack}
//                 className="flex-1 bg-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-300 transition cursor-pointer"
//               >
//                 Back
//               </button>
//               <button
//                 type="submit"
//                 className="flex-1 bg-[#2E6FF3] text-white font-medium py-3 rounded-xl hover:bg-[#0c4dcf] transition flex items-center justify-center gap-2 cursor-pointer"
//               >
//                 Next
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//                 </svg>
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DriverRegTraining;