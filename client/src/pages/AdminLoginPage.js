import AdminLogin from '../components/AdminLogin';
import { useNavigate } from 'react-router-dom';

const AdminLoginPage = () => {
    const navigate = useNavigate();
    return <AdminLogin navigate={navigate} />;
};

export default AdminLoginPage;