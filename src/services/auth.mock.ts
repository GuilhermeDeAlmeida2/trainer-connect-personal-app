import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Trainer {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  trainer: Trainer;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

const SESSION_KEY = '@trainer_connect_session';

export const authMock = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simula delay de rede
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Validação simples - se ambos campos não estão vazios
    if (!credentials.email.trim() || !credentials.password.trim()) {
      throw new Error('Credenciais inválidas');
    }

    // Mock sempre retorna sucesso se campos não estão vazios
    const mockResponse: AuthResponse = {
      token: 'mock-token-12345',
      trainer: {
        id: 't1',
        name: 'Guilherme',
        email: credentials.email,
      },
    };

    // Salva no AsyncStorage
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(mockResponse));

    return mockResponse;
  },

  async logout(): Promise<void> {
    await AsyncStorage.removeItem(SESSION_KEY);
  },

  async getSession(): Promise<AuthResponse | null> {
    try {
      const sessionData = await AsyncStorage.getItem(SESSION_KEY);
      if (sessionData) {
        return JSON.parse(sessionData);
      }
      return null;
    } catch (error) {
      console.error('Erro ao recuperar sessão:', error);
      return null;
    }
  },

  async isAuthenticated(): Promise<boolean> {
    const session = await this.getSession();
    return session !== null;
  },
};

