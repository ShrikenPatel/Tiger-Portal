import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!email || !password) {
      setError('Please enter both email and password');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      await signIn(email, password);
      // Navigate to the intended page or dashboard
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--background-dark)'
    }}>
      <div style={{
        maxWidth: '400px',
        width: '100%',
        padding: '2rem',
        backgroundColor: 'var(--background-lighter)',
        borderRadius: '0.5rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div>
          <h2 style={{
            marginTop: '1.5rem',
            textAlign: 'center',
            fontSize: '1.875rem',
            fontWeight: '700',
            color: 'white'
          }}>
            Sign in to Tiger Advisory
          </h2>
        </div>
        <form onSubmit={handleSubmit} style={{
          marginTop: '2rem',
          gap: '1.5rem'
        }}>
          {error && (
            <div style={{
              color: 'var(--primary-300)',
              textAlign: 'center',
              padding: '0.5rem',
              borderRadius: '0.25rem',
              backgroundColor: 'var(--primary-300)'
            }}>
              {error}
            </div>
          )}
          <div>
            <input
              type="email"
              required
              style={{
                appearance: 'none',
                borderRadius: '0',
                border: '1px solid rgba(255,255,255,0.1)',
                placeholderColor: 'var(--text-lighter)',
                color: 'white',
                backgroundColor: 'var(--background-lighter)',
                padding: '0.5rem 0.75rem',
                fontSize: '0.875rem',
                width: '100%'
              }}
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <input
              type="password"
              required
              style={{
                appearance: 'none',
                borderRadius: '0',
                border: '1px solid rgba(255,255,255,0.1)',
                placeholderColor: 'var(--text-lighter)',
                color: 'white',
                backgroundColor: 'var(--background-lighter)',
                padding: '0.5rem 0.75rem',
                fontSize: '0.875rem',
                width: '100%'
              }}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={loading}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.5rem 1rem',
                border: 'none',
                backgroundColor: 'var(--primary-500)',
                color: 'white',
                fontSize: '0.875rem',
                fontWeight: '500',
                borderRadius: '0.25rem',
                width: '100%',
                marginBottom: '1rem'
              }}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
            <div style={{ textAlign: 'center', marginTop: '1rem' }}>
              <p style={{ color: 'var(--text-lighter)', marginBottom: '0.5rem' }}>
                Don't have an account?{' '}
                <a 
                  href="/register" 
                  style={{
                    color: 'var(--primary-300)',
                    textDecoration: 'none',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseOut={(e) => e.target.style.textDecoration = 'none'}
                >
                  Sign up
                </a>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
