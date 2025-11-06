import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setUser } = useAuth();

  useEffect(() => {
    const handleCallback = async () => {
      console.log('AuthCallback: Component mounted');
      const token = searchParams.get('token');
      const error = searchParams.get('error');
      
      console.log('AuthCallback: Token from URL:', token ? 'Token received' : 'No token');
      console.log('AuthCallback: Error from URL:', error);

      if (error) {
        toast.error('Authentication failed. Please try again.');
        navigate('/login');
        return;
      }

      if (token) {
        try {
          console.log('AuthCallback: Storing token in localStorage');
          // Store token in localStorage
          localStorage.setItem('token', token);

          // Fetch user data with the token
          const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
          console.log('AuthCallback: Fetching user data from:', `${apiUrl}/auth/me`);
          
          const response = await fetch(`${apiUrl}/auth/me`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });

          console.log('AuthCallback: Fetch response status:', response.status);

          if (response.ok) {
            const data = await response.json();
            console.log('AuthCallback: User data received:', data);
            
            localStorage.setItem('user', JSON.stringify(data.user));
            
            // Update auth context
            if (setUser) {
              setUser(data.user);
            }
            
            toast.success('Login successful!');
            console.log('AuthCallback: Navigating to dashboard');
            
            // Use a short delay to ensure state updates
            setTimeout(() => {
              navigate('/dashboard', { replace: true });
            }, 100);
          } else {
            const errorData = await response.json().catch(() => ({}));
            console.error('AuthCallback: Failed to fetch user data:', errorData);
            throw new Error(errorData.message || 'Failed to fetch user data');
          }
        } catch (error) {
          console.error('Auth callback error:', error);
          toast.error('Authentication failed. Please try again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        }
      } else {
        console.error('AuthCallback: No token in URL');
        toast.error('No token received. Please try again.');
        navigate('/login');
      }
    };

    handleCallback();
  }, [searchParams, navigate, setUser]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="spinner-large mb-4"></div>
        <h2 className="text-2xl font-bold text-white">Completing authentication...</h2>
        <p className="text-white/80 mt-2">Please wait while we log you in.</p>
      </div>
    </div>
  );
};

export default AuthCallback;
