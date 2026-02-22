import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, ArrowRight, Lock, Key, AlertCircle, Zap } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // if already authenticated as superadmin - redirect to dashboard
  useEffect(() => {
    if (localStorage.getItem('superadmin') === 'true') {
      navigate('/superadmin');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // Simulate API call delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const adminEmail = import.meta.env.VITE_SUPERADMIN_EMAIL;
    const adminPass = import.meta.env.VITE_SUPERADMIN_PASSWORD;

    if (email === adminEmail && password === adminPass) {
      // mark superadmin authenticated
      localStorage.setItem('superadmin', 'true');
      navigate('/superadmin');
    } else {
      setError('Invalid credentials');
    }
    setLoading(false);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      background: 'var(--bg-primary)', 
      padding: '16px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background elements (monochrome) */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(0,0,0,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        left: '-5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(0,0,0,0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        zIndex: 0
      }} />
      
      <div className="animate-slide-up" style={{ 
        width: '100%', 
        maxWidth: 440, 
        padding: 'clamp(28px, 6vw, 48px)', 
        border: '1px solid var(--border-color)', 
        borderRadius: 'var(--radius-hard)', 
        background: 'var(--bg-surface)',
        boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.2)',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Header with icon and title */}
        <div style={{ marginBottom: 40, textAlign: 'center' }}>
          <div style={{
            width: 64,
            height: 64,
            background: '#000',
            borderRadius: 'var(--radius-hard)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px'
          }}>
            <Shield size={32} style={{ color: 'white' }} />
          </div>
          <h1 style={{ 
            fontSize: 'clamp(28px, 6vw, 36px)', 
            fontWeight: 800, 
            marginBottom: 12, 
            letterSpacing: '-0.03em', 
            textTransform: 'uppercase',
            color: '#fff'
          }}>
            Platform Admin
          </h1>
          <p style={{ 
            color: 'var(--text-muted)', 
            fontSize: 'clamp(14px, 2vw, 15px)',
            maxWidth: 300,
            margin: '0 auto'
          }}>
            Secure access to the global platform administration panel
          </p>
        </div>

        {/* Error message with animation */}
        {error && (
          <div style={{ 
            border: '1px solid #ef4444', 
            borderRadius: 'var(--radius-hard)', 
            padding: '14px 18px', 
            marginBottom: 28, 
            background: 'rgba(239, 68, 68, 0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            animation: 'slideDown 0.3s ease'
          }}>
            <AlertCircle size={18} color="#ef4444" style={{ flexShrink: 0 }} />
            <span style={{ color: '#ef4444', fontSize: 13, fontWeight: 600 }}>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email field */}
          <div className="input-group" style={{ marginBottom: 24 }}>
            <label style={{ 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em', 
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginBottom: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              <Key size={12} />
              Admin Email
            </label>
            <input 
              className="input" 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="admin@vrajbirje.com" 
              required 
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-hard)',
                background: 'var(--bg-primary)',
                color: 'var(--text-high)',
                fontSize: 14,
                transition: 'all 0.2s',
                opacity: loading ? 0.6 : 1
              }}
              onFocus={e => e.target.style.borderColor = '#8b5cf6'}
              onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
            />
          </div>

          {/* Password field */}
          <div className="input-group" style={{ marginBottom: 32 }}>
            <label style={{ 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em', 
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginBottom: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}>
              <Lock size={12} />
              Password
            </label>
            <input 
              className="input" 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••" 
              required 
              disabled={loading}
              style={{
                width: '100%',
                padding: '14px 16px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-hard)',
                background: 'var(--bg-primary)',
                color: 'var(--text-high)',
                fontSize: 14,
                transition: 'all 0.2s',
                opacity: loading ? 0.6 : 1
              }}
              onFocus={e => e.target.style.borderColor = '#8b5cf6'}
              onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
            />
          </div>

          {/* Submit button */}
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={loading} 
            style={{ 
              width: '100%', 
              marginBottom: 24,
              padding: '16px 20px',
              background: '#000',
              border: '1px solid #fff',
              borderRadius: 'var(--radius-hard)',
              color: '#fff',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.8 : 1,
              transition: 'all 0.2s',
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
            }}
            onMouseEnter={e => !loading && (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseLeave={e => !loading && (e.currentTarget.style.transform = 'translateY(0)')}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ 
                  width: 16, 
                  height: 16, 
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTopColor: 'white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <ArrowRight size={16} />
                <span>Access Platform Admin</span>
              </>
            )}
          </button>
        </form>

        {/* Security notice and alternative links */}
        <div style={{ 
          borderTop: '1px solid var(--border-color)', 
          paddingTop: 24,
          marginTop: 8
        }}>

          {/* Navigation links */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12
          }}>
            <Link 
              to="/login" 
              style={{ 
                fontSize: 12, 
                color: 'var(--text-muted)', 
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: 'var(--radius-hard)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--bg-secondary)';
                e.currentTarget.style.color = 'var(--text-high)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              ← Organization Login
            </Link>
            
            <Link 
              to="/register" 
              style={{ 
                fontSize: 12, 
                color: 'var(--text-muted)', 
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 12px',
                borderRadius: 'var(--radius-hard)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--bg-secondary)';
                e.currentTarget.style.color = 'var(--text-high)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              Create Account →
            </Link>
          </div>

          {/* Environment indicator */}
          <div style={{ 
            marginTop: 24,
            textAlign: 'center',
            fontSize: 10,
            color: 'var(--text-muted)',
            opacity: 0.6
          }}>
            <span className="mono">🔐 Secure Connection • {import.meta.env.MODE === 'development' ? 'Development' : 'Production'} Environment</span>
          </div>
        </div>
      </div>
    </div>
  );
}