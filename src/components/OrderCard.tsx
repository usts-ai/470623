import { motion } from 'framer-motion';

interface Order {
  id: string;
  client: string;
  plateforme: string;
  montant: string;
  statut: 'en_cours' | 'livree' | 'annulee';
  heure: string;
  image: string;
}

interface OrderCardProps {
  order: Order;
  index: number;
}

const OrderCard = ({ order, index }: OrderCardProps) => {
  const statusColors = {
    en_cours: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    livree: 'bg-green-100 text-green-800 border-green-200',
    annulee: 'bg-red-100 text-red-800 border-red-200',
  };

  const statusLabels = {
    en_cours: 'En cours',
    livree: 'Livrée',
    annulee: 'Annulée',
  };

  const platformColors = {
    'Uber Eats': 'from-black to-gray-800',
    'Deliveroo': 'from-[#00C900] to-[#00A000]',
    'Autre': 'from-gray-500 to-gray-700',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ x: 5, scale: 1.02 }}
      className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition-shadow flex items-center space-x-4"
    >
      <motion.img
        src={order.image}
        alt={order.client}
        className="w-16 h-16 rounded-lg object-cover"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 300 }}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-semibold text-gray-800 truncate">{order.client}</h4>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[order.statut]}`}>
            {statusLabels[order.statut]}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className={`px-3 py-1 rounded-lg text-xs font-semibold text-white bg-gradient-to-r ${platformColors[order.plateforme as keyof typeof platformColors] || platformColors['Autre']}`}>
              {order.plateforme}
            </span>
            <span className="text-sm text-gray-500">{order.heure}</span>
          </div>
          <span className="text-lg font-bold text-gray-800">{order.montant}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default OrderCard;
