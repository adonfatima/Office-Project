import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
} from "@/redux/features/adminPayment/adminPaymentApi";
import {
  PaymentMode,
  UpdatePaymentSettingsDto,
} from "@/redux/types/adminPayment.type";
import { Info } from "lucide-react";

const PaymentSettingsPage = () => {
  const { data: settingsData, isLoading } = useGetSettingsQuery();
  const [updateSettings, { isLoading: isUpdating }] =
    useUpdateSettingsMutation();
  const settings = settingsData?.data;

  const { register, handleSubmit, reset, watch, setValue } =
    useForm<UpdatePaymentSettingsDto>();

  useEffect(() => {
    if (settings) {
      reset({
        paymentEnabled: settings.paymentEnabled,
        driverPaymentsEnabled: settings.driverPaymentsEnabled,
        platformFeesEnabled: settings.platformFeesEnabled,
        timeBasedPricingEnabled: settings.timeBasedPricingEnabled,
        automaticPayoutsEnabled: settings.automaticPayoutsEnabled,
        payoutDayOfMonth: settings.payoutDayOfMonth ?? undefined,
        paymentMode: settings.paymentMode,
      });
    }
  }, [settings, reset]);

  const onSubmit = async (data: UpdatePaymentSettingsDto) => {
    try {
      await updateSettings(data).unwrap();
      toast.success("Settings updated successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update settings");
    }
  };

  const paymentMode = watch("paymentMode");

  if (isLoading) return <div className="p-6">Loading settings...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Payment Settings
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Global Toggle */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Global Payment System
              </h3>
              <p className="text-sm text-gray-500">
                Enable or disable the entire payment collection system.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                {...register("paymentEnabled")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Payment Mode
          </h3>
          <div className="flex gap-4">
            <label
              className={`flex-1 p-4 border rounded-xl cursor-pointer transition-all ${
                paymentMode === PaymentMode.VOLUNTEER
                  ? "border-blue-500 bg-blue-50 ring-1 ring-blue-500"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  value={PaymentMode.VOLUNTEER}
                  checked={paymentMode === PaymentMode.VOLUNTEER}
                  onChange={() =>
                    setValue("paymentMode", PaymentMode.VOLUNTEER)
                  }
                  className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                />
                <div>
                  <div className="font-medium text-gray-900">
                    Volunteer Mode
                  </div>
                  <div className="text-sm text-gray-500">
                    Drivers are volunteers. No payouts.
                  </div>
                </div>
              </div>
            </label>
            <label
              className={`flex-1 p-4 border rounded-xl cursor-pointer transition-all ${
                paymentMode === PaymentMode.PAID
                  ? "border-green-500 bg-green-50 ring-1 ring-green-500"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  value={PaymentMode.PAID}
                  checked={paymentMode === PaymentMode.PAID}
                  onChange={() => setValue("paymentMode", PaymentMode.PAID)}
                  className="w-4 h-4 text-green-600 focus:ring-green-500"
                />
                <div>
                  <div className="font-medium text-gray-900">Paid Mode</div>
                  <div className="text-sm text-gray-500">
                    Drivers receive payouts for rides.
                  </div>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Feature Flags */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
            Feature Flags
          </h3>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">Driver Payments</h4>
                <p className="text-sm text-gray-500">
                  Allow payouts to be sent to drivers.
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                {...register("driverPaymentsEnabled")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">Platform Fees</h4>
              <p className="text-sm text-gray-500">
                Collect platform fees on transactions.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                {...register("platformFeesEnabled")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">Time-Based Pricing</h4>
              <p className="text-sm text-gray-500">
                Include duration in cost calculation.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                {...register("timeBasedPricingEnabled")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        {/* Automation */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
          <div className="flex items-center gap-2 mb-2 text-blue-600">
            <Info className="w-5 h-5" />
            <h3 className="text-lg font-semibold">Automation</h3>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">Automatic Payouts</h4>
              <p className="text-sm text-gray-500">
                Automatically trigger settlements on specific days.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                {...register("automaticPayoutsEnabled")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Payout Day of Month
            </label>
            <select
              className="w-full md:w-1/3 px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              {...register("payoutDayOfMonth")}
            >
              {[...Array(28)].map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Day of the month to trigger automatic payouts.
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isUpdating}
            className="px-8 py-3 bg-gray-900 text-white font-medium rounded-xl hover:bg-gray-800 disabled:opacity-50 transition-all shadow-lg hover:shadow-xl"
          >
            {isUpdating ? "Saving Changes..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentSettingsPage;
