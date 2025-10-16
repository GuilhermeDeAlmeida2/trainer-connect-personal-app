import {useState, useEffect, createContext, useContext, ReactNode, useCallback} from 'react';
import {authMock, AuthResponse, LoginCredentials, Trainer} from '../services/auth.mock';

interface SessionContextType {
  session: AuthResponse | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signOut: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

interface SessionProviderProps {
  children: ReactNode;
}

export const SessionProvider = ({children}: SessionProviderProps) => {
  const [session, setSession] = useState<AuthResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = session !== null;

  const signIn = useCallback(async (credentials: LoginCredentials) => {
    try {
      setIsLoading(true);
      const authResponse = await authMock.login(credentials);
      setSession(authResponse);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      setIsLoading(true);
      await authMock.logout();
      setSession(null);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const restoreSession = useCallback(async () => {
    try {
      setIsLoading(true);
      const savedSession = await authMock.getSession();
      setSession(savedSession);
    } catch (error) {
      console.error('Erro ao restaurar sessão:', error);
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: SessionContextType = {
    session,
    isLoading,
    isAuthenticated,
    signIn,
    signOut,
    restoreSession,
  };

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = (): SessionContextType => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error('useSession deve ser usado dentro de um SessionProvider');
  }
  return context;
};

// Hook simples para uso direto sem contexto (alternativa)
export const useSessionSimple = () => {
  const [session, setSession] = useState<AuthResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const signIn = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const authResponse = await authMock.login(credentials);
      setSession(authResponse);
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    try {
      await authMock.logout();
      setSession(null);
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const restoreSession = async () => {
    setIsLoading(true);
    try {
      const savedSession = await authMock.getSession();
      setSession(savedSession);
    } catch (error) {
      console.error('Erro ao restaurar sessão:', error);
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    session,
    isLoading,
    isAuthenticated: session !== null,
    signIn,
    signOut,
    restoreSession,
  };
};

