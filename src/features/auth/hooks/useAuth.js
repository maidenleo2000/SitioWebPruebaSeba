import { useState, useCallback } from 'react';
import { useLocalStorage } from '../../../hooks/useLocalStorage';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage(
    'auth_isAuthenticated',
    false
  );
  const [error, setError] = useState(null);

  const login = useCallback((username, password) => {
    setError(null);

    if (username === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
      return true;
    }

    setError('Usuario o contraseña incorrectos');
    return false;
  }, [setIsAuthenticated]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, [setIsAuthenticated]);

  return { isAuthenticated, login, logout, error };
}
