import AsyncStorage from '@react-native-async-storage/async-storage';
import { StudentWorkout } from '../navigation/types';

// Função para gerar chave de armazenamento por aluno
const getStorageKey = (studentId: string): string => {
  return `@trainer/studentWorkouts:${studentId}`;
};

// Função para gerar ID único
const generateId = (): string => {
  return `workout-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Função para obter timestamp atual
const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};

// Função para obter data atual no formato YYYY-MM-DD
const getCurrentDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

// Dados mock iniciais para alguns alunos
const getMockWorkouts = (studentId: string): StudentWorkout[] => {
  if (studentId === 'student-1') {
    return [
      {
        id: 'workout-1',
        studentId: 'student-1',
        date: '2024-01-20',
        title: 'Treino A - Peito e Tríceps',
        focus: 'Hipertrofia',
        durationMin: 60,
        exercises: [
          {
            name: 'Supino Reto',
            sets: 4,
            reps: '8-12',
            restSec: 90,
          },
          {
            name: 'Supino Inclinado',
            sets: 3,
            reps: '10-15',
            restSec: 75,
          },
          {
            name: 'Tríceps Pulley',
            sets: 4,
            reps: '12-15',
            restSec: 60,
          },
        ],
        notes: 'Boa execução, aumentou carga no supino',
        completed: true,
        rpe: 8,
        createdAt: '2024-01-20T08:00:00Z',
        updatedAt: '2024-01-20T09:00:00Z',
      },
      {
        id: 'workout-2',
        studentId: 'student-1',
        date: '2024-01-18',
        title: 'Treino B - Costas e Bíceps',
        focus: 'Hipertrofia',
        durationMin: 55,
        exercises: [
          {
            name: 'Puxada Frontal',
            sets: 4,
            reps: '8-12',
            restSec: 90,
          },
          {
            name: 'Remada Curvada',
            sets: 4,
            reps: '10-12',
            restSec: 75,
          },
          {
            name: 'Rosca Direta',
            sets: 3,
            reps: '12-15',
            restSec: 60,
          },
        ],
        notes: 'Foco na técnica da remada',
        completed: true,
        rpe: 7,
        createdAt: '2024-01-18T08:00:00Z',
        updatedAt: '2024-01-18T09:00:00Z',
      },
    ];
  }

  if (studentId === 'student-2') {
    return [
      {
        id: 'workout-3',
        studentId: 'student-2',
        date: '2024-01-19',
        title: 'Treino Cardio + Força',
        focus: 'Emagrecimento',
        durationMin: 45,
        exercises: [
          {
            name: 'Agachamento',
            sets: 3,
            reps: '15-20',
            restSec: 60,
          },
          {
            name: 'Burpees',
            sets: 3,
            reps: '10-12',
            restSec: 90,
          },
          {
            name: 'Prancha',
            sets: 3,
            reps: '30-45s',
            restSec: 60,
          },
        ],
        notes: 'Treino intenso, boa resistência',
        completed: true,
        rpe: 9,
        createdAt: '2024-01-19T07:00:00Z',
        updatedAt: '2024-01-19T08:00:00Z',
      },
    ];
  }

  return [];
};

// Inicializar dados se não existirem
const initializeData = async (studentId: string): Promise<void> => {
  try {
    const storageKey = getStorageKey(studentId);
    const existingData = await AsyncStorage.getItem(storageKey);
    
    if (!existingData) {
      const mockWorkouts = getMockWorkouts(studentId);
      await AsyncStorage.setItem(storageKey, JSON.stringify(mockWorkouts));
    }
  } catch (error) {
    console.error('Erro ao inicializar treinos do aluno:', error);
  }
};

// Listar treinos de um aluno
export const listWorkouts = async (studentId: string): Promise<StudentWorkout[]> => {
  try {
    await initializeData(studentId);
    const storageKey = getStorageKey(studentId);
    const data = await AsyncStorage.getItem(storageKey);
    const workouts = data ? JSON.parse(data) : [];
    
    // Ordenar por data decrescente e depois por updatedAt desc
    return workouts.sort((a: StudentWorkout, b: StudentWorkout) => {
      const dateComparison = new Date(b.date).getTime() - new Date(a.date).getTime();
      if (dateComparison !== 0) return dateComparison;
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  } catch (error) {
    console.error('Erro ao listar treinos do aluno:', error);
    return [];
  }
};

// Obter treino específico
export const getWorkout = async (studentId: string, workoutId: string): Promise<StudentWorkout | undefined> => {
  try {
    const workouts = await listWorkouts(studentId);
    return workouts.find(workout => workout.id === workoutId);
  } catch (error) {
    console.error('Erro ao obter treino:', error);
    return undefined;
  }
};

// Criar novo treino
export const createWorkout = async (studentId: string, input: Partial<StudentWorkout>): Promise<StudentWorkout> => {
  try {
    const workouts = await listWorkouts(studentId);
    const newWorkout: StudentWorkout = {
      id: generateId(),
      studentId,
      date: input.date || getCurrentDate(),
      title: input.title || '',
      focus: input.focus,
      durationMin: input.durationMin,
      exercises: input.exercises || [],
      notes: input.notes,
      completed: input.completed || false,
      rpe: input.rpe,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };

    const updatedWorkouts = [...workouts, newWorkout];
    const storageKey = getStorageKey(studentId);
    await AsyncStorage.setItem(storageKey, JSON.stringify(updatedWorkouts));
    
    return newWorkout;
  } catch (error) {
    console.error('Erro ao criar treino:', error);
    throw error;
  }
};

// Atualizar treino
export const updateWorkout = async (studentId: string, workoutId: string, patch: Partial<StudentWorkout>): Promise<StudentWorkout> => {
  try {
    const workouts = await listWorkouts(studentId);
    const workoutIndex = workouts.findIndex(workout => workout.id === workoutId);
    
    if (workoutIndex === -1) {
      throw new Error('Treino não encontrado');
    }

    const updatedWorkout: StudentWorkout = {
      ...workouts[workoutIndex],
      ...patch,
      id: workoutId, // Garantir que o ID não seja alterado
      studentId, // Garantir que o studentId não seja alterado
      updatedAt: getCurrentTimestamp(),
    };

    workouts[workoutIndex] = updatedWorkout;
    const storageKey = getStorageKey(studentId);
    await AsyncStorage.setItem(storageKey, JSON.stringify(workouts));
    
    return updatedWorkout;
  } catch (error) {
    console.error('Erro ao atualizar treino:', error);
    throw error;
  }
};

// Excluir treino
export const deleteWorkout = async (studentId: string, workoutId: string): Promise<void> => {
  try {
    const workouts = await listWorkouts(studentId);
    const updatedWorkouts = workouts.filter(workout => workout.id !== workoutId);
    const storageKey = getStorageKey(studentId);
    await AsyncStorage.setItem(storageKey, JSON.stringify(updatedWorkouts));
  } catch (error) {
    console.error('Erro ao excluir treino:', error);
    throw error;
  }
};
