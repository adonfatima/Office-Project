import React from 'react';


const HealthHistory: React.FC = () => {
  return (
    <div className="w-full bg-gray-50 mb-4">
      <div className="w-full mx-auto">
        {/* Header Section */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
            <div>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                Payments & Earnings
              </h1>
              <p className="text-sm md:text-base text-gray-600">
                Track your earnings and payout history
              </p>
            </div>
            <span className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-semibold bg-blue-600 text-white w-fit">
              Volunteer Mode
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthHistory;