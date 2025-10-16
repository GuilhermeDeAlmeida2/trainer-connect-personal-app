import { create } from 'zustand';
import { Student, StudentWorkout } from '../navigation/types';
import {
  listStudents,
  getStudent,
  createStudent as createStudentService,
  updateStudent as updateStudentService,
  deleteStudent as deleteStudentService,
} from '../services/students.mock';
import {
  listWorkouts,
  getWorkout,
  createWorkout as createWorkoutService,
  updateWorkout as updateWorkoutService,
  deleteWorkout as deleteWorkoutService,
} from '../services/studentWorkouts.mock';

export type StudentsState = {
  students: Student[];
  workoutsByStudent: Record<string, StudentWorkout[]>;
  loading: boolean;
  error: string | null;

  // Ações gerais
  init: () => Promise<void>;
  clearError: () => void;

  // Ações para alunos
  addStudent: (input: Partial<Student>) => Promise<Student>;
  updateStudent: (id: string, patch: Partial<Student>) => Promise<Student>;
  removeStudent: (id: string) => Promise<void>;
  reloadStudents: () => Promise<void>;

  // Ações para treinos
  addWorkout: (studentId: string, input: Partial<StudentWorkout>) => Promise<StudentWorkout>;
  updateWorkout: (studentId: string, workoutId: string, patch: Partial<StudentWorkout>) => Promise<StudentWorkout>;
  removeWorkout: (studentId: string, workoutId: string) => Promise<void>;
  reloadStudent: (studentId: string) => Promise<void>;
};

export const useStudentsStore = create<StudentsState>((set, get) => ({
  students: [],
  workoutsByStudent: {},
  loading: false,
  error: null,

  // Ações gerais
  init: async () => {
    set({ loading: true, error: null });
    try {
      const students = await listStudents();
      set({ students, loading: false });

      // Carregar treinos dos alunos com seeds
      const workoutsByStudent: Record<string, StudentWorkout[]> = {};
      for (const student of students) {
        const workouts = await listWorkouts(student.id);
        workoutsByStudent[student.id] = workouts;
      }
      set({ workoutsByStudent });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao carregar dados',
        loading: false 
      });
    }
  },

  clearError: () => set({ error: null }),

  // Ações para alunos
  addStudent: async (input: Partial<Student>) => {
    set({ loading: true, error: null });
    try {
      const newStudent = await createStudentService(input);
      set(state => ({
        students: [...state.students, newStudent],
        workoutsByStudent: {
          ...state.workoutsByStudent,
          [newStudent.id]: [], // Inicializar array vazio de treinos
        },
        loading: false,
      }));
      return newStudent;
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao criar aluno',
        loading: false 
      });
      throw error;
    }
  },

  updateStudent: async (id: string, patch: Partial<Student>) => {
    set({ loading: true, error: null });
    try {
      const updatedStudent = await updateStudentService(id, patch);
      set(state => ({
        students: state.students.map(student => 
          student.id === id ? updatedStudent : student
        ),
        loading: false,
      }));
      return updatedStudent;
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao atualizar aluno',
        loading: false 
      });
      throw error;
    }
  },

  removeStudent: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await deleteStudentService(id);
      set(state => {
        const newWorkoutsByStudent = { ...state.workoutsByStudent };
        delete newWorkoutsByStudent[id];
        
        return {
          students: state.students.filter(student => student.id !== id),
          workoutsByStudent: newWorkoutsByStudent,
          loading: false,
        };
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao excluir aluno',
        loading: false 
      });
      throw error;
    }
  },

  reloadStudents: async () => {
    set({ loading: true, error: null });
    try {
      const students = await listStudents();
      set({ students, loading: false });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao recarregar alunos',
        loading: false 
      });
    }
  },

  // Ações para treinos
  addWorkout: async (studentId: string, input: Partial<StudentWorkout>) => {
    set({ loading: true, error: null });
    try {
      const newWorkout = await createWorkoutService(studentId, input);
      set(state => ({
        workoutsByStudent: {
          ...state.workoutsByStudent,
          [studentId]: [...(state.workoutsByStudent[studentId] || []), newWorkout],
        },
        loading: false,
      }));
      return newWorkout;
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao criar treino',
        loading: false 
      });
      throw error;
    }
  },

  updateWorkout: async (studentId: string, workoutId: string, patch: Partial<StudentWorkout>) => {
    set({ loading: true, error: null });
    try {
      const updatedWorkout = await updateWorkoutService(studentId, workoutId, patch);
      set(state => ({
        workoutsByStudent: {
          ...state.workoutsByStudent,
          [studentId]: state.workoutsByStudent[studentId]?.map(workout =>
            workout.id === workoutId ? updatedWorkout : workout
          ) || [],
        },
        loading: false,
      }));
      return updatedWorkout;
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao atualizar treino',
        loading: false 
      });
      throw error;
    }
  },

  removeWorkout: async (studentId: string, workoutId: string) => {
    set({ loading: true, error: null });
    try {
      await deleteWorkoutService(studentId, workoutId);
      set(state => ({
        workoutsByStudent: {
          ...state.workoutsByStudent,
          [studentId]: state.workoutsByStudent[studentId]?.filter(
            workout => workout.id !== workoutId
          ) || [],
        },
        loading: false,
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao excluir treino',
        loading: false 
      });
      throw error;
    }
  },

  reloadStudent: async (studentId: string) => {
    set({ loading: true, error: null });
    try {
      const workouts = await listWorkouts(studentId);
      set(state => ({
        workoutsByStudent: {
          ...state.workoutsByStudent,
          [studentId]: workouts,
        },
        loading: false,
      }));
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Erro ao recarregar treinos do aluno',
        loading: false 
      });
    }
  },
}));
