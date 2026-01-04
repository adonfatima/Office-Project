
import React from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useCreatePricingRuleMutation, useGetCurrentPricingRuleQuery } from '@/redux/features/adminPayment/adminPaymentApi';
import { UpdatePricingRuleDto } from '@/redux/types/adminPayment.type';

const PricingRulesPage = () => {
    const { data: currentRuleData, isLoading } = useGetCurrentPricingRuleQuery();
    const [createRule, { isLoading: isCreating }] = useCreatePricingRuleMutation();
    const currentRule = currentRuleData?.data;

    const { register, handleSubmit, reset, formState: { errors } } = useForm<UpdatePricingRuleDto>();

    // Pre-fill form when data loads
    React.useEffect(() => {
        if (currentRule) {
            reset({
                baseFare: currentRule.baseFare,
                ratePerMile: currentRule.ratePerMile,
                ratePerMinute: currentRule.ratePerMinute,
                minPayout: currentRule.minPayout,
                platformFeePercent: currentRule.platformFeePercent,
            });
        }
    }, [currentRule, reset]);

    const onSubmit = async (data: UpdatePricingRuleDto) => {
        try {
            // Ensure numbers are sent as numbers
            const formattedData = {
                baseFare: Number(data.baseFare),
                ratePerMile: Number(data.ratePerMile),
                ratePerMinute: Number(data.ratePerMinute),
                minPayout: Number(data.minPayout),
                platformFeePercent: Number(data.platformFeePercent),
            };

            await createRule(formattedData).unwrap();
            toast.success('Pricing rules updated successfully');
        } catch (error) {
            toast.error('Failed to update pricing rules');
            console.error(error);
        }
    };

    if (isLoading) return <div className="p-6">Loading pricing rules...</div>;

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Pricing Rules</h1>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="mb-6">
                    <h2 className="text-lg font-semibold mb-2">Current Active Rules</h2>
                    <p className="text-sm text-gray-500">
                        These rules determine how transport costs are calculated.
                        Updating them creates a new version effective immediately for new transports.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Base Fare ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                {...register('baseFare', { required: 'Base fair is required', min: 0 })}
                            />
                            {errors.baseFare && <span className="text-red-500 text-xs">{errors.baseFare.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Rate Per Mile ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                {...register('ratePerMile', { required: 'Rate per mile is required', min: 0 })}
                            />
                            {errors.ratePerMile && <span className="text-red-500 text-xs">{errors.ratePerMile.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Rate Per Minute ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                {...register('ratePerMinute', { required: 'Rate per minute is required', min: 0 })}
                            />
                            {errors.ratePerMinute && <span className="text-red-500 text-xs">{errors.ratePerMinute.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Payout ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                {...register('minPayout', { required: 'Minimum payout is required', min: 0 })}
                            />
                            {errors.minPayout && <span className="text-red-500 text-xs">{errors.minPayout.message}</span>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Platform Fee (%)</label>
                            <input
                                type="number"
                                step="0.1"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                {...register('platformFeePercent', { required: 'Platform fee is required', min: 0, max: 100 })}
                            />
                            {errors.platformFeePercent && <span className="text-red-500 text-xs">{errors.platformFeePercent.message}</span>}
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex justify-end">
                        <button
                            type="submit"
                            disabled={isCreating}
                            className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                        >
                            {isCreating ? 'Updating...' : 'Save New Rules'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PricingRulesPage;
