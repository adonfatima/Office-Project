
import { AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ConnectAccountError = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
                <AlertCircle className="w-10 h-10 text-red-600" />
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">Connection Failed</h1>
            <p className="text-gray-500 max-w-md mb-8">
                Something went wrong while connecting your payout account. Please try again or contact support if the issue persists.
            </p>

            <div className="flex gap-4">
                <button
                    onClick={() => navigate('/driver-dashboard/payment')}
                    className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-lg font-medium transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={() => navigate('/driver-dashboard/payment')}
                    className="bg-gray-900 text-white hover:bg-gray-800 px-6 py-2 rounded-lg font-medium transition-colors"
                >
                    Try Again
                </button>
            </div>
        </div>
    );
};

export default ConnectAccountError;
