
import { BadgeCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ConnectAccountSuccess = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <BadgeCheck className="w-10 h-10 text-green-600" />
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">Payout Account Connected!</h1>
            <p className="text-gray-500 max-w-md mb-8">
                Your Stripe account has been successfully connected. You can now receive payouts directly to your bank account.
            </p>

            <button
                onClick={() => navigate('/driver-dashboard/payment')}
                className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-3 rounded-lg font-medium transition-colors"
            >
                Return to Payment Dashboard
            </button>
        </div>
    );
};

export default ConnectAccountSuccess;
