

import React from 'react';
import { DollarSign, CheckCircle, Clock } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  amount: string;
  subtitle: string;
  trend?: string;
  iconBgColor: string;
  iconColor: string;
}

const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  amount,
  subtitle,
  trend,
  iconBgColor,
  iconColor,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6 hover:shadow-md transition-shadow">
      {/* Icon */}
      <div className={`w-10 h-10 md:w-12 md:h-12 ${iconBgColor} rounded-full flex items-center justify-center mb-3 md:mb-4`}>
        <div className={iconColor}>
          {icon}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-xs md:text-sm text-gray-600 font-medium mb-1 md:mb-2">
        {title}
      </h3>

      {/* Amount */}
      <div className="flex items-baseline gap-2 mb-1 md:mb-2">
        <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
          {amount}
        </p>
      </div>

      {/* Subtitle/Trend */}
      <div className="flex items-center gap-1">
        {trend && (
          <span className="text-xs md:text-sm text-green-600 font-medium">
            {trend}
          </span>
        )}
        <p className="text-xs md:text-sm text-gray-500">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

const EarningsStats: React.FC = () => {
  const stats = [
    {
      icon: <DollarSign className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Total Earnings',
      amount: '$87,450',
      subtitle: 'vs last month',
      trend: '+12.5%',
      iconBgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      icon: <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Total Paid Out',
      amount: '$1,200',
      subtitle: '5 completed transactions',
      iconBgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: <Clock className="w-5 h-5 md:w-6 md:h-6" />,
      title: 'Pending Payouts',
      amount: '42',
      subtitle: '2 pending requests',
      iconBgColor: 'bg-red-50',
      iconColor: 'text-red-600',
    },
  ];

  return (
    <div className="w-full bg-gray-50 ">
      <div className="w-full mx-auto">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 lg:gap-6">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              icon={stat.icon}
              title={stat.title}
              amount={stat.amount}
              subtitle={stat.subtitle}
              trend={stat.trend}
              iconBgColor={stat.iconBgColor}
              iconColor={stat.iconColor}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default EarningsStats;