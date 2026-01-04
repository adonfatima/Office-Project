/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  useGetSettingsQuery,
  useUpdateSettingsMutation,
  useGetCurrentPricingRuleQuery,
  useCreatePricingRuleMutation,
} from "@/redux/features/adminPayment/adminPaymentApi";
import {
  PaymentMode,
  UpdatePaymentSettingsDto,
  UpdatePricingRuleDto,
} from "@/redux/types/adminPayment.type";
import {
  Info,
  Settings,
  DollarSign,
  Activity,
  Zap,
  ChevronDown,
} from "lucide-react";
import SectionTitle from "@/common/SectionTitle";

const PaymentConfiguration = () => {
  // --- Payment Settings Logic ---
  const { data: settingsData, isLoading: isSettingsLoading } =
    useGetSettingsQuery();
  const [updateSettings, { isLoading: isUpdatingSettings }] =
    useUpdateSettingsMutation();
  const settings = settingsData?.data;

  const {
    register: registerSettings,
    handleSubmit: handleSubmitSettings,
    reset: resetSettings,
    watch: watchSettings,
    setValue: setValueSettings,
  } = useForm<UpdatePaymentSettingsDto>();

  useEffect(() => {
    if (settings) {
      resetSettings({
        paymentEnabled: settings.paymentEnabled,
        driverPaymentsEnabled: settings.driverPaymentsEnabled,
        platformFeesEnabled: settings.platformFeesEnabled,
        timeBasedPricingEnabled: settings.timeBasedPricingEnabled,
        automaticPayoutsEnabled: settings.automaticPayoutsEnabled,
        payoutDayOfMonth: settings.payoutDayOfMonth ?? undefined,
        paymentMode: settings.paymentMode,
      });
    }
  }, [settings, resetSettings]);

  const onSettingsSubmit = async (data: UpdatePaymentSettingsDto) => {
    try {
      await updateSettings(data).unwrap();
      toast.success("Payment settings updated successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update payment settings");
    }
  };

  const paymentMode = watchSettings("paymentMode");

  // --- Pricing Rules Logic ---
  const { data: currentRuleData, isLoading: isRulesLoading } =
    useGetCurrentPricingRuleQuery();
  const [createRule, { isLoading: isCreatingRule }] =
    useCreatePricingRuleMutation();
  const currentRule = currentRuleData?.data;

  const {
    register: registerRules,
    handleSubmit: handleSubmitRules,
    reset: resetRules,
    formState: { errors: ruleErrors },
  } = useForm<UpdatePricingRuleDto>();

  useEffect(() => {
    if (currentRule) {
      resetRules({
        baseFare: currentRule.baseFare,
        ratePerMile: currentRule.ratePerMile,
        ratePerMinute: currentRule.ratePerMinute,
        minPayout: currentRule.minPayout,
        platformFeePercent: currentRule.platformFeePercent,
      });
    }
  }, [currentRule, resetRules]);

  const onRulesSubmit = async (data: UpdatePricingRuleDto) => {
    try {
      const formattedData = {
        baseFare: Number(data.baseFare),
        ratePerMile: Number(data.ratePerMile),
        ratePerMinute: Number(data.ratePerMinute),
        minPayout: Number(data.minPayout),
        platformFeePercent: Number(data.platformFeePercent),
      };

      await createRule(formattedData).unwrap();
      toast.success("Pricing rules updated successfully");
    } catch (error) {
      toast.error("Failed to update pricing rules");
      console.error(error);
    }
  };

  if (isSettingsLoading || isRulesLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <SectionTitle
        title="Payment & Pricing Configuration"
        description="Manage global payment settings and define pricing rules for transports."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Payment Settings */}
        <div className="xl:col-span-7 space-y-6">
          <form
            onSubmit={handleSubmitSettings(onSettingsSubmit)}
            className="space-y-6"
          >
            {/* Global System Toggle */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-xl">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Global Payment System
                    </h3>
                    <p className="text-sm text-gray-500 text-balance">
                      Enable or disable the entire payment collection system for
                      all users.
                    </p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    {...registerSettings("paymentEnabled")}
                  />
                  <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            {/* Mode Selection */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="w-5 h-5 text-gray-400" />
                <h3 className="text-lg font-bold text-gray-900">
                  Operating Mode
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label
                  className={`relative p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                    paymentMode === PaymentMode.VOLUNTEER
                      ? "border-blue-500 bg-blue-50/50 shadow-sm"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    value={PaymentMode.VOLUNTEER}
                    checked={paymentMode === PaymentMode.VOLUNTEER}
                    onChange={() =>
                      setValueSettings("paymentMode", PaymentMode.VOLUNTEER)
                    }
                    className="absolute top-4 right-4 w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <div className="pr-6">
                    <div className="font-bold text-gray-900 mb-1 leading-none">
                      Volunteer Mode
                    </div>
                    <div className="text-sm text-gray-500 leading-snug">
                      Drivers function as volunteers. No financial payouts are
                      processed.
                    </div>
                  </div>
                </label>

                <label
                  className={`relative p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                    paymentMode === PaymentMode.PAID
                      ? "border-green-500 bg-green-50/50 shadow-sm"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    value={PaymentMode.PAID}
                    checked={paymentMode === PaymentMode.PAID}
                    onChange={() =>
                      setValueSettings("paymentMode", PaymentMode.PAID)
                    }
                    className="absolute top-4 right-4 w-4 h-4 text-green-600 focus:ring-green-500"
                  />
                  <div className="pr-6">
                    <div className="font-bold text-gray-900 mb-1 leading-none">
                      Paid Service
                    </div>
                    <div className="text-sm text-gray-500 leading-snug">
                      Service generates revenue. Drivers receive payouts for
                      completed transports.
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Feature Flags & Automation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                <h3 className="text-base font-bold text-gray-900 border-b border-gray-50 pb-3">
                  Service Rules
                </h3>

                {[
                  {
                    id: "driverPaymentsEnabled",
                    label: "Driver Payouts",
                    desc: "Allow funds transfer to driver accounts.",
                  },
                  {
                    id: "platformFeesEnabled",
                    label: "Collect Platform Fees",
                    desc: "Deduct fees from transaction totals.",
                  },
                  {
                    id: "timeBasedPricingEnabled",
                    label: "Duration Pricing",
                    desc: "Factor trip time into cost calculation.",
                  },
                ].map((flag) => (
                  <div
                    key={flag.id}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900 leading-none mb-1">
                        {flag.label}
                      </h4>
                      <p className="text-xs text-gray-500 leading-tight">
                        {flag.desc}
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        {...registerSettings(flag.id as any)}
                      />
                      <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
                <div className="flex items-center gap-2 mb-4 text-blue-600">
                  <Info className="w-5 h-5 shrink-0" />
                  <h3 className="text-base font-bold text-gray-900">
                    Payout Automation
                  </h3>
                </div>

                <div className="space-y-6 flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900 leading-none mb-1">
                        Auto-Settlement
                      </h4>
                      <p className="text-xs text-gray-500 leading-tight">
                        Monthly automatic bank transfers.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        {...registerSettings("automaticPayoutsEnabled")}
                      />
                      <div className="w-10 h-5 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="pt-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      Preferred Payout Day
                    </label>
                    <div className="relative">
                      <select
                        className="w-full pl-3 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                        {...registerSettings("payoutDayOfMonth")}
                      >
                        {[...Array(28)].map((_, i) => (
                          <option key={i + 1} value={i + 1}>
                            Day {i + 1} of every month
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-start">
              <button
                type="submit"
                disabled={isUpdatingSettings}
                className="px-10 py-3.5 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg hover:shadow-xl active:scale-[0.98] flex items-center gap-2"
              >
                {isUpdatingSettings ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving Settings...
                  </span>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Save Configuration
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: Pricing Rules */}
        <div className="xl:col-span-5">
          <div className="sticky top-6">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-blue-50 rounded-lg text-blue-600 font-bold">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Pricing Rules
                  </h3>
                </div>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  These variables define the algorithmic cost calculation for
                  all new transports across the platform.
                </p>
              </div>

              <form
                onSubmit={handleSubmitRules(onRulesSubmit)}
                className="p-8 pt-0 space-y-4"
              >
                <div className="grid grid-cols-1 gap-3">
                  {[
                    {
                      id: "baseFare",
                      label: "Base Fare",
                      icon: <Zap className="w-4 h-4" />,
                      unit: "$",
                      step: "0.01",
                    },
                    {
                      id: "ratePerMile",
                      label: "Rate Per Mile",
                      icon: <Activity className="w-4 h-4" />,
                      unit: "$",
                      step: "0.01",
                    },
                    {
                      id: "ratePerMinute",
                      label: "Rate Per Minute",
                      icon: <Zap className="w-4 h-4" />,
                      unit: "$",
                      step: "0.01",
                    },
                    {
                      id: "minPayout",
                      label: "Minimum Payout",
                      icon: <DollarSign className="w-4 h-4" />,
                      unit: "$",
                      step: "0.01",
                    },
                  ].map((rule) => (
                    <div key={rule.id}>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                        {rule.label}
                      </label>
                      <div className="relative group">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold group-focus-within:text-blue-600 transition-colors">
                          {rule.unit}
                        </span>
                        <input
                          type="number"
                          step={rule.step}
                          className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-transparent text-gray-900 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all outline-none font-medium text-base"
                          {...registerRules(rule.id as any, {
                            required: true,
                            min: 0,
                          })}
                        />
                      </div>
                      {ruleErrors[rule.id as keyof UpdatePricingRuleDto] && (
                        <span className="text-red-600 text-xs mt-1 block font-medium">
                          Value is required
                        </span>
                      )}
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">
                      Global Platform Fee (%)
                    </label>
                    <div className="relative group">
                      <input
                        type="number"
                        step="0.1"
                        className="w-full px-4 py-3 bg-gray-50 border border-transparent text-gray-900 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all outline-none font-medium text-base"
                        {...registerRules("platformFeePercent", {
                          required: true,
                          min: 0,
                          max: 100,
                        })}
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold group-focus-within:text-blue-600 transition-colors">
                        %
                      </span>
                    </div>
                    {ruleErrors.platformFeePercent && (
                      <span className="text-red-600 text-xs mt-1 block font-medium">
                        Required (0-100)
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isCreatingRule}
                  className="w-full mt-4 py-4 bg-gray-900 text-white font-bold rounded-2xl hover:bg-gray-800 disabled:opacity-50 transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-3"
                >
                  {isCreatingRule ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                      Updating Rules...
                    </span>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 fill-current" />
                      Save Pricing Rules
                    </>
                  )}
                </button>
                <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest mt-4 font-semibold">
                  New transports will use these rules immediately
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentConfiguration;
