import React from "react";
import SuperPayment from "./SuperPayment";
import SuperPaymentCard from "./SuperPaymentCard";
import SuperPaymentChart from "./SuperPaymentChart";

const PaymentAnalytics: React.FC = () => {
  return (
    <div className="h-full bg-gray-50 pb-10">
      <div className="p-3 sm:p-4 md:p-6 space-y-6">
        <SuperPayment />

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Financial Overview
            </h2>
            <SuperPaymentCard />
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Revenue Trends
            </h2>
            <SuperPaymentChart />
          </section>
        </div>
      </div>
    </div>
  );
};

export default PaymentAnalytics;
