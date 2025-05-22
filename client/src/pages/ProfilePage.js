import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import ProfileDisplay from '../components/ProfileDisplay';
import ProfileEdit from '../components/ProfileEdit';
import Skills from '../components/Skills';
import SkillsEdit from '../components/SkillsEdit';
import MessagesDisplay from '../components/MessagesDisplay';
import Notifications from '../components/Notifications';
import ProfileNavBar from '../components/ProfileNavBar';
import UserContactDetails from '../components/UserContactDetails'

const ProfilePage = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [skills, setSkills] = useState({ teachSkills: [], learnSkills: [] });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showTeachSkillModal, setShowTeachSkillModal] = useState(false);
    const [showLearnSkillModal, setShowLearnSkillModal] = useState(false);
    const [selectedSkill, setSelectedSkill] = useState(null);
    const [profileForm, setProfileForm] = useState({
        username: '',
        email: '',
        bio: '',
        location: '',
        phone: '',
    });
    const [teachSkillForm, setTeachSkillForm] = useState({
        skillName: '',
        category: '',
        description: '',
        availableTimes: [],
        method: '',
        dOfTeaching: '',
        sessionDuration: '',
        isFree: 'Free',
        cost: '',
    });
    const [learnSkillForm, setLearnSkillForm] = useState({
        skillName: '',
        category: '',
        learningGoal: '',
        preferredTimes: [],
        method: '',
        startDate: '',
    });

    useEffect(() => {
        const fetchProfile = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/user/profile`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                setUser(res.data);
                setProfileForm({
                    username: res.data.username || '',
                    email: res.data.email || '',
                    bio: res.data.bio || '',
                    location: res.data.location || '',
                    phone: res.data.phone || '',
                });
            } catch (err) {
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                    setError('Session expired. Please log in again.');
                } else {
                    setError(err.response?.data?.msg || 'Failed to load profile');
                }
            } finally {
                setLoading(false);
            }
        };

        const fetchSkills = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/skills/user`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                setSkills(res.data);
            } catch (err) {
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                    setError('Session expired. Please log in again.');
                } else {
                    setError(err.response?.data?.msg || 'Failed to load skills');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
        fetchSkills();
    }, [navigate]);

    const openTeachSkillModal = (skill) => {
        setSelectedSkill(skill);
        setTeachSkillForm({
            skillName: skill.skillName,
            category: skill.category,
            description: skill.description,
            availableTimes: skill.availableTimes,
            method: skill.method,
            dOfTeaching: skill.dOfTeaching,
            sessionDuration: skill.sessionDuration,
            isFree: skill.isFree,
            cost: skill.cost || '',
        });
        setShowTeachSkillModal(true);
    };

    const openLearnSkillModal = (skill) => {
        setSelectedSkill(skill);
        setLearnSkillForm({
            skillName: skill.skillName,
            category: skill.category,
            learningGoal: skill.learningGoal,
            preferredTimes: skill.preferredTimes,
            method: skill.method,
            startDate: skill.startDate.split('T')[0],
        });
        setShowLearnSkillModal(true);
    };

    const handleLike = (skillId, skillType, newLikes) => {
        setSkills(prev => {
            const updatedSkills = { ...prev };
            const skillIndex = skillType === 'teach'
                ? updatedSkills.teachSkills.findIndex(s => s._id === skillId)
                : updatedSkills.learnSkills.findIndex(s => s._id === skillId);
            if (skillIndex !== -1) {
                const skillArray = skillType === 'teach' ? updatedSkills.teachSkills : updatedSkills.learnSkills;
                skillArray[skillIndex] = { ...skillArray[skillIndex], likes: newLikes };
            }
            return updatedSkills;
        });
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

    if (loading || !user) return <div className="text-center mt-10">Loading...</div>;

    // Your main profile component
return (
    <div className="min-h-screen">
        <ProfileNavBar openProfileModal={setShowProfileModal} />
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
            <h2 className="text-2xl mb-6">Profile</h2>
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}
            
            {/* Profile Section */}
            <div id="profile" className="scroll-mt-20">
                <ProfileDisplay user={user} openProfileModal={() => setShowProfileModal(true)} />
            </div>
            
            {/* Notifications Section */}
            <div id="notifications" className="mt-12 scroll-mt-20">
                <Notifications />
            </div>
            
            {/* Skills Section */}
            <div id="skills" className="mt-12 scroll-mt-20">
                <Skills
                    skills={skills}
                    openTeachSkillModal={openTeachSkillModal}
                    openLearnSkillModal={openLearnSkillModal}
                    onLike={handleLike}
                    onComment={handleComment}
                />
            </div>
            
            {/* Messages Section */}
            <div id="messages" className="mt-12 scroll-mt-20">
                <MessagesDisplay />
            </div>
            
            {/* Modals (these don't need section IDs as they're popups) */}
            <ProfileEdit
                showModal={showProfileModal}
                setShowModal={setShowProfileModal}
                profileForm={profileForm}
                setProfileForm={setProfileForm}
                setUser={setUser}
                setError={setError}
                navigate={navigate}
            />
            <SkillsEdit
                showTeachSkillModal={showTeachSkillModal}
                setShowTeachSkillModal={setShowTeachSkillModal}
                showLearnSkillModal={showLearnSkillModal}
                setShowLearnSkillModal={setShowLearnSkillModal}
                selectedSkill={selectedSkill}
                setSelectedSkill={setSelectedSkill}
                teachSkillForm={teachSkillForm}
                setTeachSkillForm={setTeachSkillForm}
                learnSkillForm={learnSkillForm}
                setLearnSkillForm={setLearnSkillForm}
                setSkills={setSkills}
                setError={setError}
                navigate={navigate}
            />            <div id="contact-us-history" className="mt-12 scroll-mt-20">
                <UserContactDetails />
            </div>
        </div>
    </div>
);
};

export default ProfilePage;