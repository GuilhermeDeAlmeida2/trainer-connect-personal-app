import AsyncStorage from '@react-native-async-storage/async-storage';
import { Student } from '../navigation/types';

const STORAGE_KEY = '@trainer/students';

// Dados mock iniciais
const mockStudents: Student[] = [
  {
    id: 'student-1',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    age: 28,
    goal: 'Hipertrofia',
    notes: 'Aluno dedicado, sempre pontual',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'student-2',
    name: 'Maria Santos',
    email: 'maria.santos@email.com',
    age: 32,
    goal: 'Emagrecimento',
    notes: 'Prefere treinos matinais',
    createdAt: '2024-01-16T14:30:00Z',
    updatedAt: '2024-01-16T14:30:00Z',
  },
  {
    id: 'student-3',
    name: 'Pedro Costa',
    email: 'pedro.costa@email.com',
    age: 25,
    goal: 'Força',
    notes: 'Lesão no joelho, evitar agachamentos profundos',
    createdAt: '2024-01-17T09:15:00Z',
    updatedAt: '2024-01-17T09:15:00Z',
  },
  {
    id: 'student-4',
    name: 'Ana Oliveira',
    email: 'ana.oliveira@email.com',
    age: 30,
    goal: 'Condicionamento',
    notes: 'Iniciante, focar em técnica',
    createdAt: '2024-01-18T16:45:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
  },
  {
    id: 'student-5',
    name: 'Carlos Mendes',
    email: 'carlos.mendes@email.com',
    age: 35,
    goal: 'Manutenção',
    notes: 'Experiente, gosta de desafios',
    createdAt: '2024-01-19T11:20:00Z',
    updatedAt: '2024-01-19T11:20:00Z',
  },
];

// Função para gerar ID único
const generateId = (): string => {
  return `student-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Função para obter timestamp atual
const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};

// Inicializar dados se não existirem
const initializeData = async (): Promise<void> => {
  try {
    const existingData = await AsyncStorage.getItem(STORAGE_KEY);
    if (!existingData) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockStudents));
    }
  } catch (error) {
    console.error('Erro ao inicializar dados dos alunos:', error);
  }
};

// Listar todos os alunos
export const listStudents = async (): Promise<Student[]> => {
  try {
    await initializeData();
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Erro ao listar alunos:', error);
    return [];
  }
};

// Obter aluno por ID
export const getStudent = async (id: string): Promise<Student | undefined> => {
  try {
    const students = await listStudents();
    return students.find(student => student.id === id);
  } catch (error) {
    console.error('Erro ao obter aluno:', error);
    return undefined;
  }
};

// Criar novo aluno
export const createStudent = async (data: Partial<Student>): Promise<Student> => {
  try {
    const students = await listStudents();
    const newStudent: Student = {
      id: generateId(),
      name: data.name || '',
      email: data.email || '',
      age: data.age,
      goal: data.goal,
      notes: data.notes,
      avatarUrl: data.avatarUrl,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };

    const updatedStudents = [...students, newStudent];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStudents));
    
    return newStudent;
  } catch (error) {
    console.error('Erro ao criar aluno:', error);
    throw error;
  }
};

// Atualizar aluno
export const updateStudent = async (id: string, patch: Partial<Student>): Promise<Student> => {
  try {
    const students = await listStudents();
    const studentIndex = students.findIndex(student => student.id === id);
    
    if (studentIndex === -1) {
      throw new Error('Aluno não encontrado');
    }

    const updatedStudent: Student = {
      ...students[studentIndex],
      ...patch,
      id, // Garantir que o ID não seja alterado
      updatedAt: getCurrentTimestamp(),
    };

    students[studentIndex] = updatedStudent;
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    
    return updatedStudent;
  } catch (error) {
    console.error('Erro ao atualizar aluno:', error);
    throw error;
  }
};

// Excluir aluno
export const deleteStudent = async (id: string): Promise<void> => {
  try {
    const students = await listStudents();
    const updatedStudents = students.filter(student => student.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStudents));
  } catch (error) {
    console.error('Erro ao excluir aluno:', error);
    throw error;
  }
};
