import { motion } from 'framer-motion';

const Footer = () => {
  const footerLinks = {
    produit: ['Fonctionnalités', 'Tarifs', 'Intégrations', 'API'],
    ressources: ['Documentation', 'Blog', 'Support', 'Changelog'],
    entreprise: ['À propos', 'Carrières', 'Contact', 'Presse'],
    légal: ['Confidentialité', 'CGU', 'Cookies', 'Mentions légales'],
  };

  const socialLinks = [
    { name: 'Twitter', icon: 'M', color: 'from-blue-400 to-blue-600' },
    { name: 'LinkedIn', icon: 'in', color: 'from-blue-600 to-blue-800' },
    { name: 'Facebook', icon: 'f', color: 'from-blue-500 to-blue-700' },
    { name: 'Instagram', icon: '📷', color: 'from-pink-500 to-purple-600' },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 mb-4"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">V</span>
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
                Viewly
              </span>
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-md">
              Plateforme SaaS centralisant les services de livraison pour restaurateurs et commerçants. Simplifiez votre gestion avec Uber Eats, Deliveroo et bien plus.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={social.name}
                  type="button"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center text-white font-bold shadow-lg hover:shadow-xl transition-shadow`}
                >
                  {social.icon}
                </motion.button>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <div key={category}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="text-lg font-semibold mb-4 capitalize"
              >
                {category}
              </motion.h3>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (categoryIndex * 0.1) + (linkIndex * 0.05) }}
                  >
                    <motion.button
                      type="button"
                      whileHover={{ x: 5, color: '#40E0D0' }}
                      className="text-gray-400 hover:text-[#40E0D0] transition-colors block text-left w-full"
                    >
                      {link}
                    </motion.button>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Viewly. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <motion.button
              type="button"
              whileHover={{ color: '#40E0D0' }}
              className="hover:text-[#40E0D0] transition-colors"
            >
              Confidentialité
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ color: '#40E0D0' }}
              className="hover:text-[#40E0D0] transition-colors"
            >
              Conditions
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ color: '#40E0D0' }}
              className="hover:text-[#40E0D0] transition-colors"
            >
              Cookies
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
