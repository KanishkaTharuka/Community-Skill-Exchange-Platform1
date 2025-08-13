import Register from '../components/Register';
   import { useNavigate } from 'react-router-dom';
   
   const RegisterPage = () => {
       const navigate = useNavigate();
       return <Register navigate={navigate} />;
   };
   export default RegisterPage;