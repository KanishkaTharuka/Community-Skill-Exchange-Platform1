import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';

const SkillPostSlide = ({ skills }) => {
  const navigate = useNavigate();

  const colors = [
    'from-pink-500 to-purple-600',
    'from-blue-500 to-indigo-600',
    'from-teal-500 to-cyan-600',
    'from-orange-500 to-yellow-600',
    'from-purple-500 to-blue-600',
    'from-green-500 to-emerald-600',
  ];

  const combinedSkills = [
    ...skills.teachSkills.map(skill => ({ ...skill, type: 'teach' })),
    ...skills.learnSkills.map(skill => ({ ...skill, type: 'learn' })),
  ].map((skill, index) => ({
    ...skill,
    color: colors[index % colors.length], // Assign gradient color
  }));

  return (
    <div>
    <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Featured Skills</h2>
    <div className="py-12 bg-gray-900 rounded-xl">
      <style>
        {`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
      <div className="container mx-auto px-4">
        
        {combinedSkills.length > 0 ? (
          <div className="flex overflow-x-auto space-x-6 pb-4 hide-scrollbar">
            <motion.div
              className="flex gap-5" 
              animate={{ x: ['0%', '-100%'] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 40,
                  ease: 'linear',
                },
              }}
            >
              {[...combinedSkills, ...combinedSkills].map((skill, index) => (
                <motion.div
                  key={`${skill.type}-${skill._id}-${index}`} // Ensure unique keys
                  className="min-w-[300px] h-[450px] bg-gray-800/50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center text-white"
                  style={{
                    background: `linear-gradient(to bottom right, ${skill.color})`,
                    backdropFilter: 'blur(10px)',
                  }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                >
                  {skill.photo ? (
                    <Link to={`/skill/${skill._id}?type=${skill.type}`}>
                      <img
                        src={`${process.env.REACT_APP_API_URL}${skill.photo}`}
                        alt={`${skill.skillName} photo`}
                        className="w-32 h-32 rounded-full object-cover border-4 border-white mb-4 cursor-pointer hover:opacity-90 transition-opacity"
                        onError={(e) => (e.target.src = '/placeholder.jpg')}
                      />
                    </Link>
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl mb-4">
                      {skill.skillName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <h3 className="text-xl font-semibold">{skill.user?.username || 'Anonymous'}</h3>
                  <p className="text-gray-200 mb-2">{skill.skillName}</p>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm mb-4">
                    {skill.category || 'Uncategorized'}
                  </span>
                  <p className="text-gray-200 mb-6 text-sm line-clamp-2">
                    {skill.type === 'teach' ? skill.description : skill.learningGoal || 'No description'}
                  </p>
                  <button
                    onClick={() => navigate(`/profile/${skill.user?._id}`)}
                    className="bg-white text-gray-800 font-medium py-2 px-6 rounded-full hover:bg-gray-200 transition-colors flex items-center"
                  >
                    Connect
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No skills available</p>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default SkillPostSlide;