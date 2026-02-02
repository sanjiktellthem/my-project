import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext(null);

const defaultUser = {
  name: 'Гость',
  email: 'guest@library.app'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('ol-user', null);

  const login = useCallback((payload) => {
    setUser({
      name: payload.name || defaultUser.name,
      email: payload.email || defaultUser.email
    });
  }, [setUser]);

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
