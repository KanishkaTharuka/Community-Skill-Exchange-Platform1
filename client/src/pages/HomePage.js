import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import HomeSlider from '../components/HomeSlider';
import ServicesSection from '../components/ServicesSection';
import OfferSection from '../components/Offer.js';
import ContactSection from '../components/ContactSection';
import SkillPostSlide from '../components/SkillPostSlide';

const HomePage = () => {
  const [skills, setSkills] = useState({ teachSkills: [], learnSkills: [] });
  const [error, setError] = useState('');
  const [likedSkills, setLikedSkills] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/skills/approved`,
          token ? { headers: { 'x-auth-token': token } } : {}
        );
        setSkills(response.data);
        
        // Initialize liked skills
        if (response.data.teachSkills && response.data.learnSkills) {
          const initialLikedState = {};
          [...response.data.teachSkills, ...response.data.learnSkills].forEach(skill => {
            if (token && skill.likes && skill.likes.includes(token)) {
              initialLikedState[skill._id] = true;
            }
          });
          setLikedSkills(initialLikedState);
        }
      } catch (err) {
        console.error('Error fetching skills:', err);
        setError(err.response?.data?.msg || 'Failed to load skills');
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const handleLike = (skillId, skillType, newLikes) => {
    setLikedSkills(prev => ({ ...prev, [skillId]: true }));
    setSkills(prev => {
      const updatedSkills = { ...prev };
      const skillArray = skillType === 'teach' ? 'teachSkills' : 'learnSkills';
      const skillIndex = updatedSkills[skillArray].findIndex(s => s._id === skillId);
      if (skillIndex !== -1) {
        updatedSkills[skillArray][skillIndex] = {
          ...updatedSkills[skillArray][skillIndex],
          likes: newLikes
        };
      }
      return updatedSkills;
    });
  };

  const handleComment = (skillId, skillType, newComment) => {
    setSkills(prev => {
      const updatedSkills = { ...prev };
      const skillArray = skillType === 'teach' ? 'teachSkills' : 'learnSkills';
      const skillIndex = updatedSkills[skillArray].findIndex(s => s._id === skillId);
      if (skillIndex !== -1) {
        updatedSkills[skillArray][skillIndex] = {
          ...updatedSkills[skillArray][skillIndex],
          comments: [...(updatedSkills[skillArray][skillIndex].comments || []), newComment]
        };
      }
      return updatedSkills;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 py-4 sm:py-4 lg:py-4">
        {/* Home Slider with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-2 sm:mb-2"
        >
          <HomeSlider />
        </motion.div>

        {/* Services Section with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-2 sm:mb-2"
        >
          <ServicesSection />
        </motion.div>

        {/* Offer Section with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-2 sm:mb-2"
        >
          <OfferSection />
        </motion.div>

        {/* Skill Post Slide with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16"
        >
          <SkillPostSlide 
            skills={skills} 
            likedSkills={likedSkills} 
            onLike={handleLike} 
            onComment={handleComment} 
            loading={loading} 
            error={error} 
          />
        </motion.div>

        {/* Contact Section with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <ContactSection />
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;