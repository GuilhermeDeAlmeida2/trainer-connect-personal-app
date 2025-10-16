export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type AppTabParamList = {
  Home: undefined;
  Students: undefined;
  Plans: undefined;
  Schedule: undefined;
  Billing: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  // Futuras telas podem ser adicionadas aqui
};

// Tipos para Students
export type Student = {
  id: string;
  name: string;
  email: string;
  age?: number;
  goal?: string;        // objetivo
  notes?: string;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type StudentWorkout = {
  id: string;
  studentId: string;
  date: string;         // 'YYYY-MM-DD'
  title: string;
  focus?: string;       // ex: "Hipertrofia"
  durationMin?: number;
  exercises?: Array<{
    name: string;
    sets: number;
    reps: string;       // "8–12"
    restSec?: number;
  }>;
  notes?: string;
  completed?: boolean;
  rpe?: number;         // 1..10
  createdAt: string;
  updatedAt: string;
};

// Tipos para navegação dos Students
export type StudentsStackParamList = {
  StudentsList: undefined;
  StudentDetails: { studentId: string };
  StudentEdit: { studentId?: string }; // undefined para criação
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

