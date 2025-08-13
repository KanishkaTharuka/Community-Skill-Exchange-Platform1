import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import SkillFilter from '../components/SkillFilter';
import SkillList from '../components/SkillList';

const AdminSkillsPage = () => {
    const navigate = useNavigate();
    const [skills, setSkills] = useState({ teachSkills: [], learnSkills: [] });
    const [skillFilter, setSkillFilter] = useState({ type: '', status: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchSkills = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/admin/skills`, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
                params: skillFilter,
            });
            setSkills(res.data);
            setError('');
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
                setError('Session expired. Please log in again.');
            } else {
                setError(err.response?.data?.msg || 'Failed to load skills');
            }
            console.error('Error fetching skills:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSkills();
    }, [skillFilter]);

    const handleSkillAction = async (skillId, action) => {
        try {
            await axios.put(`${process.env.REACT_APP_API_URL}/admin/skills/${skillId}/${action}`, {}, {
                headers: { 'x-auth-token': localStorage.getItem('token') },
            });
            fetchSkills();
            setError('');
        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/login');
                setError('Session expired. Please log in again.');
            } else {
                setError(err.response?.data?.msg || `Failed to ${action} skill`);
            }
            console.error(`Error in ${action} skill:`, err);
        }
    };

    const handleDeleteSkill = async (skillId) => {
        if (window.confirm('Are you sure you want to delete this skill?')) {
            try {
                await axios.delete(`${process.env.REACT_APP_API_URL}/admin/skills/${skillId}`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') },
                });
                fetchSkills();
                setError('');
            } catch (err) {
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                    setError('Session expired. Please log in again.');
                } else {
                    setError(err.response?.data?.msg || 'Failed to delete skill');
                }
                console.error('Error deleting skill:', err);
            }
        }
    };

    return (
        <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
            <h2 className="text-2xl mb-6">Skills Management</h2>
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}
            {loading && <p className="text-gray-500 mb-4">Loading skills...</p>}
            <SkillFilter skillFilter={skillFilter} setSkillFilter={setSkillFilter} />
            <SkillList
                skills={skills}
                loading={loading}
                handleSkillAction={handleSkillAction}
                handleDeleteSkill={handleDeleteSkill}
            />
        </div>
    );
};

export default AdminSkillsPage;