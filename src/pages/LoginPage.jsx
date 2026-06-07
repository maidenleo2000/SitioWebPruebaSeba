import { useState } from 'react';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      navigate('/');
    }
  };

  return (
    <section className="hero" style={{ minHeight: 'calc(100vh - 70px)' }}>
      <div className="hero-content" style={{ maxWidth: '400px' }}>
        <h2>Iniciar Sesión</h2>
        <p style={{ marginBottom: '2rem' }}>
          Accedé al panel de administración
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            textAlign: 'left',
          }}
        >
          <div className="form-group">
            <input
              type="text"
              placeholder="Usuario"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.8rem',
                background: '#1E293B',
                border: '1px solid #334155',
                borderRadius: '0.8rem',
                color: 'white',
              }}
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '0.8rem',
                background: '#1E293B',
                border: '1px solid #334155',
                borderRadius: '0.8rem',
                color: 'white',
              }}
            />
          </div>

          {error && (
            <p style={{ color: '#EF4444', textAlign: 'center' }}>{error}</p>
          )}

          <button type="submit" className="cta-button" style={{ width: '100%' }}>
            Ingresar
          </button>
        </form>
      </div>
    </section>
  );
}
