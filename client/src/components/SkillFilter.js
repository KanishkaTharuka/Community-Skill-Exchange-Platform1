// client/src/components/SkillFilter.js
import PropTypes from 'prop-types';

const SkillFilter = ({ skillFilter, setSkillFilter }) => {
    return (
        <div className="flex space-x-4 mb-6">
            <select
                value={skillFilter.type}
                onChange={(e) => setSkillFilter(prev => ({ ...prev, type: e.target.value }))}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
                aria-label="Filter by skill type"
            >
                <option value="">All Types</option>
                <option value="teach">Teach Skills</option>
                <option value="learn">Learn Skills</option>
            </select>
            <select
                value={skillFilter.status}
                onChange={(e) => setSkillFilter(prev => ({ ...prev, status: e.target.value }))}
                className="p-2 border rounded focus:ring-2 focus:ring-blue-500"
                aria-label="Filter by skill status"
            >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
            </select>
        </div>
    );
};

SkillFilter.propTypes = {
    skillFilter: PropTypes.shape({
        type: PropTypes.string,
        status: PropTypes.string,
    }).isRequired,
    setSkillFilter: PropTypes.func.isRequired,
};

export default SkillFilter;