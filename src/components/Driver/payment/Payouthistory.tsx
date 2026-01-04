import React from 'react';
import { Info } from 'lucide-react';

const Payouthistory: React.FC = () => {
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

        {/* Volunteer Driver Status Alert */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 md:p-5 lg:p-6">
          <div className="flex gap-3 md:gap-4">
            {/* Info Icon */}
            <div className="shrink-0">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Info className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm md:text-base lg:text-lg font-semibold text-blue-900 mb-1 md:mb-2">
                
                





              </h3>
              <p className="text-xs md:text-sm lg:text-base text-blue-800 leading-relaxed">
                You're currently operating as a volunteer driver. Payouts are not active yet. When we transition to paid drivers this section will automatically activate and you'll be able to connect your payment account.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Content Placeholder */}
        {/* <div className="mt-6 bg-white rounded-lg border border-gray-200 p-6 md:p-8">
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Earnings Yet
            </h3>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Your earnings and payment history will appear here once the paid driver program is activated.
            </p>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Payouthistory;