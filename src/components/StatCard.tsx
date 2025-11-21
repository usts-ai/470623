import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: ReactNode;
  gradient: string;
  delay?: number;
}

const StatCard = ({ title, value, change, trend, icon, gradient, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow relative overflow-hidden"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-10 rounded-full -mr-16 -mt-16`} />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className={`w-12 h-12 ${gradient} rounded-lg flex items-center justify-center text-white text-xl`}
          >
            {icon}
          </motion.div>
        </div>
        <motion.p
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.2, type: 'spring' }}
          className="text-3xl font-bold text-gray-800 mb-2"
        >
          {value}
        </motion.p>
        <div className="flex items-center space-x-2">
          <span className={`text-sm font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
            {change}
          </span>
          <motion.svg
            animate={{ y: trend === 'up' ? [0, -3, 0] : [0, 3, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`w-4 h-4 ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            {trend === 'up' ? (
              <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            ) : (
              <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
            )}
          </motion.svg>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
