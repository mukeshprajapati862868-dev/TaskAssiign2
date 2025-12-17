import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/useAuth';
import '../styles/AuthPages.css';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (formData) => {
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const result = login(formData.email, formData.password);

      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.message);
      }

      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      <div className="auth-content">
        <div className="auth-left">
          <div className="auth-welcome">
            <div className="welcome-icon">📋</div>
            <h1>TaskFlow</h1>
            <p>Streamline your team's work</p>
            <p className="subtitle">
              Manage tasks, track progress, and collaborate seamlessly with your team.
            </p>
          </div>
        </div>

        <div className="auth-right">
          {error && <div className="error-banner">{error}</div>}
          <AuthForm mode="login" onSubmit={handleLogin} isLoading={isLoading} />

          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/signup" className="auth-link">
                Sign up here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
