import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import OrderCard from '../components/OrderCard';
import ChartCard from '../components/ChartCard';

const Dashboard = () => {
  const [stats, setStats] = useState({
    commandes: '1,247',
    revenus: '12,450€',
    clients: '342',
    taux: '94.2%',
  });

  const recentOrders = [
    {
      id: '1',
      client: 'Marie Dubois',
      plateforme: 'Uber Eats',
      montant: '24,50€',
      statut: 'en_cours' as const,
      heure: '14:32',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    },
    {
      id: '2',
      client: 'Jean Martin',
      plateforme: 'Deliveroo',
      montant: '18,90€',
      statut: 'livree' as const,
      heure: '14:15',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    {
      id: '3',
      client: 'Sophie Bernard',
      plateforme: 'Uber Eats',
      montant: '32,00€',
      statut: 'en_cours' as const,
      heure: '14:05',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    {
      id: '4',
      client: 'Pierre Leroy',
      plateforme: 'Deliveroo',
      montant: '15,75€',
      statut: 'livree' as const,
      heure: '13:48',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
    {
      id: '5',
      client: 'Emma Rousseau',
      plateforme: 'Uber Eats',
      montant: '28,30€',
      statut: 'annulee' as const,
      heure: '13:30',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    },
  ];

  const chartData = {
    commandes: [45, 52, 48, 61, 55, 67, 73],
    revenus: [1200, 1450, 1320, 1680, 1520, 1890, 2100],
  };

  const chartLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        commandes: String(parseInt(prev.commandes.replace(/,/g, '')) + Math.floor(Math.random() * 3)),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Tableau de bord
          </h1>
          <p className="text-gray-600">
            Gérez vos livraisons et suivez vos performances en temps réel
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Commandes aujourd'hui"
            value={stats.commandes}
            change="+12.5%"
            trend="up"
            icon="📦"
            gradient="bg-gradient-to-br from-[#007BFF] to-[#40E0D0]"
            delay={0.1}
          />
          <StatCard
            title="Revenus du jour"
            value={stats.revenus}
            change="+8.3%"
            trend="up"
            icon="💰"
            gradient="bg-gradient-to-br from-[#7B1FA2] to-[#007BFF]"
            delay={0.2}
          />
          <StatCard
            title="Clients actifs"
            value={stats.clients}
            change="+5.1%"
            trend="up"
            icon="👥"
            gradient="bg-gradient-to-br from-[#40E0D0] to-[#007BFF]"
            delay={0.3}
          />
          <StatCard
            title="Taux de satisfaction"
            value={stats.taux}
            change="+2.1%"
            trend="up"
            icon="⭐"
            gradient="bg-gradient-to-br from-[#FFD700] to-[#FFA500]"
            delay={0.4}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Commandes récentes</h2>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white rounded-lg text-sm font-medium"
              >
                Voir tout
              </motion.button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {recentOrders.map((order, index) => (
                <OrderCard key={order.id} order={order} index={index} />
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Intégrations actives</h2>
            <div className="space-y-4">
              {[
                { name: 'Uber Eats', status: 'active', orders: '623' },
                { name: 'Deliveroo', status: 'active', orders: '489' },
                { name: 'Just Eat', status: 'inactive', orders: '0' },
              ].map((platform, index) => (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${platform.status === 'active' ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <span className="font-medium text-gray-800">{platform.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm text-gray-600">{platform.orders} commandes</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-6 px-4 py-2 border-2 border-[#007BFF] text-[#007BFF] rounded-lg font-medium hover:bg-[#007BFF] hover:text-white transition-colors"
            >
              Ajouter une intégration
            </motion.button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ChartCard
            title="Commandes par jour (7 derniers jours)"
            data={chartData.commandes}
            labels={chartLabels}
            color="#007BFF"
            delay={0.7}
          />
          <ChartCard
            title="Revenus par jour (7 derniers jours)"
            data={chartData.revenus}
            labels={chartLabels}
            color="#7B1FA2"
            delay={0.8}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] rounded-xl shadow-2xl p-8 text-white"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h2 className="text-3xl font-bold mb-2">Optimisez vos livraisons</h2>
              <p className="text-blue-100">
                Accédez à des statistiques détaillées et des outils avancés pour booster vos performances
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-[#007BFF] rounded-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Découvrir les fonctionnalités
            </motion.button>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
