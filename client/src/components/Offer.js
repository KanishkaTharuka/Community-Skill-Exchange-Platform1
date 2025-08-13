import { FiUsers, FiBook, FiAward, FiClock } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Offer
 = () => {
  const offers = [
    {
      title: "Basic Membership",
      description: "Get started with skill sharing in your local community. Access basic features and connect with nearby members.",
      details: "View Details",
      tag: "FREE",
      icon: <FiUsers className="w-6 h-6" />,
      bgColor: "from-green-100 to-green-50"
    },
    {
      title: "Skill Pro Package",
      description: "Unlock advanced features including priority matching, skill verification, and extended meeting durations.",
      details: "View Details",
      tag: "NEW",
      icon: <FiBook className="w-6 h-6" />,
      bgColor: "from-blue-100 to-blue-50"
    },
    {
      title: "Community Leader",
      description: "For active members who organize events. Includes group management tools and promotional benefits.",
      details: "View Details",
      tag: "20% OFF",
      icon: <FiAward className="w-6 h-6" />,
      bgColor: "from-purple-100 to-purple-50"
    },
    {
      title: "Premium Exchange",
      description: "Our most comprehensive package with all features plus dedicated support and skill certification.",
      details: "View Details",
      tag: "35% OFF",
      icon: <FiClock className="w-6 h-6" />,
      bgColor: "from-orange-100 to-orange-50"
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -5,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="py-6 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">WHAT WE OFFER</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Connect, learn and grow with our community skill exchange platform. 
            Whether you're looking to share your expertise or acquire new skills, 
            we have options for every type of learner and teacher.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              className={`bg-gradient-to-br ${offer.bgColor} rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
            >
              {/* Animated background element */}
              <div className="absolute inset-0 overflow-hidden">
                <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full bg-white bg-opacity-20 animate-pulse delay-${index * 100}`}></div>
              </div>
              
              {/* Tag */}
              {offer.tag && (
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className={`text-xs font-semibold px-2 py-1 rounded-full mb-4 inline-block ${
                    offer.tag === "FREE" ? "bg-green-100 text-green-800" :
                    offer.tag === "NEW" ? "bg-blue-100 text-blue-800" :
                    "bg-orange-100 text-orange-800"
                  }`}
                >
                  {offer.tag}
                </motion.div>
              )}
              
              {/* Icon */}
              <motion.div 
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="bg-white bg-opacity-70 w-12 h-12 rounded-full flex items-center justify-center mb-4 shadow-sm"
              >
                {offer.icon}
              </motion.div>
              
              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3 relative z-10">{offer.title}</h3>
              <p className="text-gray-600 mb-6 relative z-10">{offer.description}</p>
              
              <motion.button 
                whileHover={{ x: 3 }}
                className="text-blue-600 font-medium hover:text-blue-800 transition-colors duration-300 relative z-10 flex items-center"
              >
                {offer.details} <span className="ml-1">→</span>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Offer
;