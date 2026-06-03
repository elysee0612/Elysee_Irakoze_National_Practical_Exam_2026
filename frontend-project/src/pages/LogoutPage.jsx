import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { setAuthToken } from '../services/apiService';

const LogoutPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem('sms_token');
    localStorage.removeItem('sms_user');
    setAuthToken(null);
    navigate('/login');
  }, [navigate]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
        <h1 className="text-2xl font-semibold text-slate-900">Logging out...</h1>
        <p className="mt-3 text-slate-500">You are being redirected to the login page.</p>
      </div>
    </div>
  );
};

export default LogoutPage;
