import Login from '../components/Login';
   import { useNavigate } from 'react-router-dom';
   
   const LoginPage = () => {
       const navigate = useNavigate();
       return <Login navigate={navigate} />;
   };
   export default LoginPage;