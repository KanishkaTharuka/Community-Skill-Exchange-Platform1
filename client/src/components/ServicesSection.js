import { FiShare2, FiUsers, FiBookOpen, FiRefreshCw } from 'react-icons/fi';

const ServicesSection = () => {
  const services = [
    {
      title: "Skill Sharing",
      description: "Connect with community members to teach and learn valuable skills in a reciprocal exchange system.",
      results: "500+ skills shared monthly",
      icon: <FiShare2 className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Community Building",
      description: "Strengthen local connections through shared learning experiences and collaborative growth.",
      results: "200+ active communities",
      icon: <FiUsers className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Peer Learning",
      description: "Engage in one-on-one or group learning sessions tailored to your specific needs and interests.",
      results: "90% user satisfaction rate",
      icon: <FiBookOpen className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Knowledge Exchange",
      description: "Trade expertise without monetary transactions in our credit-based skill sharing economy.",
      results: "10,000+ hours exchanged",
      icon: <FiRefreshCw className="w-8 h-8 text-blue-600" />
    }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">How Our Platform Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
              {/* Icon container centered at top */}
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-full bg-blue-50 inline-flex">
                  {service.icon}
                </div>
              </div>
              
              {/* Content below icon */}
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="mt-auto">
                <p className="text-sm font-medium text-blue-600">{service.results}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;