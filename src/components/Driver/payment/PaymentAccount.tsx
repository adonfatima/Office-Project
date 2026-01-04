// import React from 'react';
// import { CreditCard, ExternalLink } from 'lucide-react';

// const PaymentAccount: React.FC = () => {
//   return (
//     <div className="w-full bg-gray-50 p-2 md:p-6 lg:p-6">
//       <div className="w-full mx-auto">
//         {/* Header Section */}
//         <div className="mb-6">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
//             <h1 className="text-xl md:text-2xl font-bold text-gray-900">
//               Payment Account
//             </h1>
//             <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 w-fit">
//               Coming Soon
//             </span>
//           </div>
//           <p className="text-sm md:text-base text-gray-600">
//             Connect your bank account to receive payouts
//           </p>
//         </div>

//         {/* Stripe Connect Card */}
//         <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
//           <div className="p-4 md:p-6">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//               {/* Left Section - Icon and Text */}
//               <div className="flex items-start gap-3 md:gap-4 flex-1">
//                 {/* Icon */}
//                 <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                   <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
//                 </div>

//                 {/* Text Content */}
//                 <div className="flex-1 min-w-0">
//                   <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">
//                     Stripe Connect
//                   </h3>
//                   <p className="text-sm md:text-base text-gray-600">
//                     Available when transitioning to paid drivers.
//                   </p>
//                 </div>
//               </div>

//               {/* Right Section - Connect Button */}
//               <div className="flex sm:justify-end">
//                 <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
//                   <span className="text-sm md:text-base">Connect</span>
//                   <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Additional Info Card (Optional) */}
//         {/* <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-100">
//           <div className="flex gap-3">
//             <div className="flex-shrink-0">
//               <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
//               </svg>
//             </div>
//             <div className="flex-1">
//               <h4 className="text-sm font-medium text-blue-900 mb-1">
//                 Secure Payment Setup
//               </h4>
//               <p className="text-sm text-blue-800">
//                 Your banking information is securely processed through Stripe. We never store your sensitive financial data.
//               </p>
//             </div>
//           </div>
//         </div> */}
//       </div>
//     </div>
//   );
// };

// export default PaymentAccount;



// import React, { useState } from 'react';
// import { CreditCard, ExternalLink, X, ArrowRight } from 'lucide-react';

// // ================= AddPaymentMethod Component =================
// interface AddPaymentMethodProps {
//   onClose: () => void;
// }

// const AddPaymentMethod: React.FC<AddPaymentMethodProps> = ({ onClose }) => {
//   const [selectedMethod, setSelectedMethod] = useState('stripe');

//   const handleContinue = () => {
//     console.log('Continue with:', selectedMethod);
//     onClose(); // Close modal after continue
//   };

//   return (
// <div className="fixed inset-0 z-50 bg-[#2D3C5266]  p-4 flex items-center justify-center">
//   <div className="w-full max-w-sm">
//     {/* Modal Container */}
//     <div className="bg-white rounded-lg shadow-xl ">
//       {/* Header */}
//       <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200">
//         <h2 className="text-lg md:text-xl font-semibold text-gray-900">
//           Add Payment Method
//         </h2>
//         <button
//           onClick={onClose}
//           className="p-1 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
//           aria-label="Close modal"
//         >
//           <X className="w-5 h-5 md:w-6 md:h-6 text-gray-500" />
//         </button>
//       </div>

//       {/* Content */}
//       <div className="p-4 md:p-6 space-y-3">
//         {/* Stripe Pay Option */}
//         <label
//           htmlFor="stripe-pay"
//           className="flex items-center justify-between p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all group"
//         >
//           <div className="flex items-center gap-3 flex-1">
//             <input
//               type="radio"
//               id="stripe-pay"
//               name="payment-method"
//               value="stripe"
//               checked={selectedMethod === 'stripe'}
//               onChange={(e) => setSelectedMethod(e.target.value)}
//               className="w-4 h-4 md:w-5 md:h-5 text-blue-600 focus:ring-2 focus:ring-blue-500 cursor-pointer"
//             />
//             <span className="text-sm md:text-base text-gray-700 font-medium">
//               Stripe Pay
//             </span>
//           </div>
//           <div className="flex-shrink-0">
//             <span className="text-xl md:text-2xl font-bold text-blue-600">stripe</span>
//           </div>
//         </label>

//         {/* PayPal Placeholder */}
//         <label
//           htmlFor="paypal"
//           className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-not-allowed opacity-50"
//         >
//           <div className="flex items-center gap-3 flex-1">
//             <input
//               type="radio"
//               id="paypal"
//               name="payment-method"
//               value="paypal"
//               disabled
//               className="w-4 h-4 md:w-5 md:h-5 text-blue-600 cursor-not-allowed"
//             />
//             <span className="text-sm md:text-base text-gray-400 font-medium">
//               PayPal (Coming Soon)
//             </span>
//           </div>
//         </label>
//       </div>

//       {/* Footer */}
//       <div className="flex flex-col sm:flex-row gap-3 p-4 md:p-6 border-t border-gray-200">
//         <button
//           onClick={onClose}
//           className="w-full sm:w-auto px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
//         >
//           Cancel
//         </button>
//         <button
//           onClick={handleContinue}
//           className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//         >
//           <span>Continue</span>
//           <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
//         </button>
//       </div>
//     </div>
//   </div>
// </div>

//   );
// };

// // ================= PaymentAccount Component =================
// const PaymentAccount: React.FC = () => {
//   const [isDialogOpen, setIsDialogOpen] = useState(false);

//   return (
//     <div className="w-full bg-gray-50 p-2 md:p-6 lg:p-6">
//       <div className="w-full mx-auto">
//         {/* Header Section */}
//         <div className="mb-6">
//           <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
//             <h1 className="text-xl md:text-2xl font-bold text-gray-900">
//               Payment Account
//             </h1>
//             <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 w-fit">
//               Coming Soon
//             </span>
//           </div>
//           <p className="text-sm md:text-base text-gray-600">
//             Connect your bank account to receive payouts
//           </p>
//         </div>

//         {/* Stripe Connect Card */}
//         <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
//           <div className="p-4 md:p-6">
//             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//               {/* Left Section - Icon and Text */}
//               <div className="flex items-start gap-3 md:gap-4 flex-1">
//                 <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
//                   <CreditCard className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">
//                     Stripe Connect
//                   </h3>
//                   <p className="text-sm md:text-base text-gray-600">
//                     Available when transitioning to paid drivers.
//                   </p>
//                 </div>
//               </div>

//               {/* Right Section - Connect Button */}
//               <div className="flex sm:justify-end">
//                 <button
//                   onClick={() => setIsDialogOpen(true)}
//                   className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//                 >
//                   <span className="text-sm md:text-base">Connect</span>
//                   <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Render Modal */}
//       {isDialogOpen && <AddPaymentMethod onClose={() => setIsDialogOpen(false)} />}
//     </div>
//   );
// };

// export default PaymentAccount;
// import React, { useState } from 'react';
// import {  ExternalLink, X,  } from 'lucide-react';
// import TransactionDetails from './PaymentDialog/TransactionDetails';

// // ----------------- Second Dialog -----------------
// interface ConfirmDialogProps {
//   onClose: () => void;
// }

// const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ onClose }) => {
//   return (
//     <div className="fixed inset-0 z-50 bg-gray-900 bg-opacity-40 p-4 flex items-center justify-center">
//       {/* <div className="w-full max-w-sm bg-white rounded-lg shadow-xl">
//         <div className="flex items-center justify-between p-4 border-b border-gray-200">
//           <h2 className="text-lg md:text-xl font-semibold text-gray-900">
//             Confirm Payment
//           </h2>
//           <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
//             <X className="w-5 h-5 md:w-6 md:h-6 text-gray-500" />
//           </button>
//         </div>
//         <div className="p-4 md:p-6">
//           <p className="text-gray-700 text-sm md:text-base">
//             Your payment method has been selected. Do you want to continue?
//           </p>
//         </div>
//         <div className="flex flex-col sm:flex-row gap-3 p-4 md:p-6 border-t border-gray-200">
//           <button
//             onClick={onClose}
//             className="w-full sm:w-auto px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
//           >
//             Cancel
//           </button>
//           <button className="w-full sm:flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
//             Confirm
//           </button>
//         </div>
//       </div> */}
//       <TransactionDetails />
//     </div>
//   );
// };

// // ----------------- Add Payment Method Dialog -----------------
// interface AddPaymentMethodProps {
//   onClose: () => void;
//   onContinue: () => void;
// }

// const AddPaymentMethod: React.FC<AddPaymentMethodProps> = ({ onClose, onContinue }) => {
//   const [selectedMethod, setSelectedMethod] = useState('stripe');

//   return (
//     <div className="fixed inset-0 z-50 bg-gray-900 bg-opacity-40 p-4 flex items-center justify-center">
//       <div className="w-full max-w-sm bg-white rounded-lg shadow-xl">
//         <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200">
//           <h2 className="text-lg md:text-xl font-semibold text-gray-900">
//             Add Payment Method
//           </h2>
//           <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
//             <X className="w-5 h-5 md:w-6 md:h-6 text-gray-500" />
//           </button>
//         </div>

//         <div className="p-4 md:p-6 space-y-3">
//           <label className="flex items-center justify-between p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50">
//             <div className="flex items-center gap-3 flex-1">
//               <input
//                 type="radio"
//                 value="stripe"
//                 checked={selectedMethod === 'stripe'}
//                 onChange={(e) => setSelectedMethod(e.target.value)}
//                 className="w-4 h-4 md:w-5 md:h-5 text-blue-600"
//               />
//               <span className="text-gray-700 font-medium">Stripe Pay</span>
//             </div>
//             <span className="text-blue-600 font-bold text-xl md:text-2xl">stripe</span>
//           </label>
//         </div>

//         <div className="flex flex-col sm:flex-row gap-3 p-4 md:p-6 border-t border-gray-200">
//           <button
//             onClick={onClose}
//             className="w-full sm:w-auto px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={onContinue} // <-- OPEN SECOND DIALOG
//             className="w-full sm:flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//           >
//             Continue
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // ----------------- Main Component -----------------
// const PaymentAccount: React.FC = () => {
//   const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
//   const [isConfirmOpen, setIsConfirmOpen] = useState(false);

//   return (
//     <div className="w-full bg-gray-50 p-6">
//       <div className="bg-white rounded-lg p-6 shadow-sm flex justify-between items-center">
//         <div>
//           <h1 className="text-xl md:text-2xl font-bold text-gray-900">Payment Account</h1>
//           <p className="text-gray-600 text-sm md:text-base">
//             Connect your bank account to receive payouts
//           </p>
//         </div>
//         <button
//           onClick={() => setIsAddPaymentOpen(true)}
//           className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
//         >
//           Connect
//           <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
//         </button>
//       </div>

//       {isAddPaymentOpen && (
//         <AddPaymentMethod
//           onClose={() => setIsAddPaymentOpen(false)}
//           onContinue={() => {
//             setIsAddPaymentOpen(false);
//             setIsConfirmOpen(true); // open second dialog
//           }}
//         />
//       )}

//       {isConfirmOpen && <ConfirmDialog onClose={() => setIsConfirmOpen(false)} />}
//     </div>
//   );
// };

// export default PaymentAccount;

import React, { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';

// ----------------- Transaction Details Dialog -----------------
interface TransactionDetailsProps {
  onClose?: () => void;
  payoutId?: string;
  date?: string;
  notes?: string;
  amount?: string;
  status?: string;
}

const TransactionDetails: React.FC<TransactionDetailsProps> = ({
  onClose,
  payoutId = 'PYT-001',
  date = '2025-10-22',
  notes = "Payment for Max's transport",
  amount = '$250.00',
  status = 'Pending',
}) => {
  return (
    <div className="w-full max-w-lg">
      {/* Modal Container */}
      <div className="bg-white rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between p-4 md:p-6 border-b border-gray-200">
          <div className="flex-1">
            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-1">
              Transaction Details
            </h2>
            <p className="text-xs md:text-sm text-gray-600">
              Complete information about this transaction
            </p>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="p-1 ml-4 hover:bg-gray-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4 md:p-6 space-y-4 md:space-y-5">
          {/* Payout ID and Date Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Payout ID */}
            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                Payout ID
              </label>
              <div className="px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm md:text-base text-gray-900">{payoutId}</p>
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <div className="px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm md:text-base text-gray-900">{date}</p>
              </div>
            </div>
          </div>

          {/* Notes and Amount Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Notes */}
            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                Notes
              </label>
              <div className="px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm md:text-base text-gray-900">{notes}</p>
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
                Amount
              </label>
              <div className="px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm md:text-base font-semibold text-gray-900">{amount}</p>
              </div>
            </div>
          </div>

          {/* Status Row */}
          <div>
            <label className="block text-xs md:text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <div className="px-3 md:px-4 py-2.5 md:py-3 bg-gray-50 rounded-lg border border-gray-200">
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs md:text-sm font-medium ${
                status === 'Pending' 
                  ? 'bg-yellow-100 text-yellow-800' 
                  : status === 'Completed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {status}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row gap-3 p-4 md:p-6 border-t border-gray-200 bg-gray-50 rounded-b-lg">
          {onClose && (
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Close
            </button>
          )}
          <button
            className="w-full sm:flex-1 px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Download Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------- Add Payment Method Dialog -----------------
interface AddPaymentMethodProps {
  onClose: () => void;
  onContinue: () => void;
}

const AddPaymentMethod: React.FC<AddPaymentMethodProps> = ({ onClose, onContinue }) => {
  const [selectedMethod, setSelectedMethod] = useState('stripe');

  return (
    <div className="w-full max-w-sm">
      <div className="bg-white rounded-lg shadow-xl">
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200">
          <h2 className="text-lg md:text-xl font-semibold text-gray-900">
            Add Payment Method
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 md:w-6 md:h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-4 md:p-6 space-y-3">
          <label className="flex items-center justify-between p-4 border border-gray-300 rounded-lg cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all">
            <div className="flex items-center gap-3 flex-1">
              <input
                type="radio"
                value="stripe"
                checked={selectedMethod === 'stripe'}
                onChange={(e) => setSelectedMethod(e.target.value)}
                className="w-4 h-4 md:w-5 md:h-5 text-blue-600"
              />
              <span className="text-sm md:text-base text-gray-700 font-medium">Stripe Pay</span>
            </div>
            <span className="text-blue-600 font-bold text-xl md:text-2xl">stripe</span>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 p-4 md:p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onContinue}
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 text-sm md:text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

// ----------------- Confirm Dialog (Transaction Details) -----------------
interface ConfirmDialogProps {
  onClose: () => void;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#2D3C5266] bg-opacity-40 p-4 flex items-start sm:items-center justify-center overflow-y-auto">
      <div className="my-4 sm:my-0">
        <TransactionDetails onClose={onClose} />
      </div>
    </div>
  );
};

// ----------------- Main Component -----------------
const PaymentAccount: React.FC = () => {
  const [isAddPaymentOpen, setIsAddPaymentOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  return (
    <div className="w-full  bg-gray-50 mt-4">
      <div className="w-full mx-auto">
        {/* Header Card */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
            <div>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                Payment Account
              </h1>
              <p className="text-sm md:text-base text-gray-600">
                Connect your bank account to receive payouts
              </p>
            </div>
            <span className="inline-flex items-center px-3 md:px-4 py-1.5 md:py-2 rounded-md text-xs md:text-sm font-semibold bg-green-100 text-green-700 w-fit">
              Coming Soon
            </span>
          </div>
        </div>

        {/* Stripe Connect Card */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="p-4 md:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3 md:gap-4 flex-1">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">
                    Stripe Connect
                  </h3>
                  <p className="text-sm md:text-base text-gray-600">
                    Available when transitioning to paid drivers.
                  </p>
                </div>
              </div>
              <div className="flex sm:justify-end">
                <button
                  onClick={() => setIsAddPaymentOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 md:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <span className="text-sm md:text-base">Connect</span>
                  <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      {isAddPaymentOpen && (
        <div className="fixed inset-0 z-50 bg-[#2D3C5266] bg-opacity-40 p-4 flex items-center justify-center">
          <AddPaymentMethod
            onClose={() => setIsAddPaymentOpen(false)}
            onContinue={() => {
              setIsAddPaymentOpen(false);
              setIsConfirmOpen(true);
            }}
          />
        </div>
      )}

      {isConfirmOpen && <ConfirmDialog onClose={() => setIsConfirmOpen(false)} />}
    </div>
  );
};

export default PaymentAccount;