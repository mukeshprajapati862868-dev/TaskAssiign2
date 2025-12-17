import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/useAuth';
import '../styles/AuthPages.css';

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (formData) => {
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      const result = signup(formData.email, formData.password, formData.fullName);

      if (result.success) {
        navigate('/login', {
          state: { message: 'Signup successful! Please log in with your credentials.' }
        });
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
              Join your team and start managing tasks efficiently today.
            </p>
          </div>
        </div>

        <div className="auth-right">
          {error && <div className="error-banner">{error}</div>}
          <AuthForm mode="signup" onSubmit={handleSignup} isLoading={isLoading} />

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
