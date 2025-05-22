import { useState, useEffect } from 'react';
import axios from 'axios';
import SkillDisplay from '../components/SkillDisplay';

const Home = () => {
    const [skills, setSkills] = useState({ teachSkills: [], learnSkills: [] });
    const [error, setError] = useState('');
    const [likedSkills, setLikedSkills] = useState({}); // Define state and setter

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/skills/approved`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });

                // Initialize likedSkills based on current user's likes
                const userId = localStorage.getItem('userId'); // Assuming userId is stored in localStorage
                const initialLikedSkills = {};
                res.data.teachSkills.forEach(skill => {
                    initialLikedSkills[skill._id] = skill.likes.includes(userId);
                });
                res.data.learnSkills.forEach(skill => {
                    initialLikedSkills[skill._id] = skill.likes.includes(userId);
                });

                setSkills(res.data);
                setLikedSkills(initialLikedSkills);
                setError('');
            } catch (err) {
                setError(err.response?.data?.msg || 'Failed to load skills');
            }
        };
        fetchSkills();
    }, []);

    const handleLike = (skillId, skillType, newLikes, setLikedSkills) => { // Add setLikedSkills as param
        setSkills(prev => {
            const updatedSkills = { ...prev };
            const skillIndex = skillType === 'teach'
                ? updatedSkills.teachSkills.findIndex(s => s._id === skillId)
                : updatedSkills.learnSkills.findIndex(s => s._id === skillId);
            if (skillIndex !== -1) {
                const skillArray = skillType === 'teach' ? updatedSkills.teachSkills : updatedSkills.learnSkills;
                skillArray[skillIndex] = { ...skillArray[skillIndex], likes: new Array(newLikes).fill('') }; // Update likes count
            }
            return updatedSkills;
        });
        setLikedSkills(prev => ({ ...prev, [skillId]: true })); // Use passed setLikedSkills
    };

    const handleComment = (skillId, skillType, newComment) => {
        setSkills(prev => {
            const updatedSkills = { ...prev };
            const skillIndex = skillType === 'teach'
                ? updatedSkills.teachSkills.findIndex(s => s._id === skillId)
                : updatedSkills.learnSkills.findIndex(s => s._id === skillId);
            if (skillIndex !== -1) {
                const skillArray = skillType === 'teach' ? updatedSkills.teachSkills : updatedSkills.learnSkills;
                skillArray[skillIndex] = {
                    ...skillArray[skillIndex],
                    comments: [...(skillArray[skillIndex].comments || []), newComment],
                };
            }
            return updatedSkills;
        });
    };

    return <SkillDisplay 
        skills={skills} 
        error={error} 
        onLike={handleLike} 
        onComment={handleComment} 
        likedSkills={likedSkills} 
        setLikedSkills={setLikedSkills} // Pass setLikedSkills prop
    />;
};

export default Home;