// Definir o tipo MarkedDates localmente
type MarkedDates = {
  [date: string]: {
    marked?: boolean;
    dots?: Array<{
      color: string;
    }>;
  };
};

export interface Workout {
  id: string;
  title: string;
  focus: string;
  durationMin: number;
  time: string;
  clientName?: string;
}

export interface MonthlyMarks {
  [date: string]: {
    marked: boolean;
    dots: Array<{
      color: string;
    }>;
  };
}

const MOCK_WORKOUTS: {[date: string]: Workout[]} = {
  '2025-01-15': [
    {
      id: 'w1',
      title: 'Treino Funcional',
      focus: 'Força e Condicionamento',
      durationMin: 60,
      time: '08:00',
      clientName: 'João Silva',
    },
    {
      id: 'w2',
      title: 'Pilates',
      focus: 'Flexibilidade',
      durationMin: 45,
      time: '18:00',
      clientName: 'Maria Santos',
    },
  ],
  '2025-01-16': [
    {
      id: 'w3',
      title: 'Musculação',
      focus: 'Peito e Tríceps',
      durationMin: 90,
      time: '07:00',
      clientName: 'Carlos Oliveira',
    },
  ],
  '2025-01-18': [
    {
      id: 'w4',
      title: 'CrossFit',
      focus: 'Condicionamento',
      durationMin: 60,
      time: '09:00',
      clientName: 'Ana Costa',
    },
    {
      id: 'w5',
      title: 'Yoga',
      focus: 'Relaxamento',
      durationMin: 50,
      time: '19:00',
      clientName: 'Pedro Lima',
    },
  ],
  '2025-01-20': [
    {
      id: 'w6',
      title: 'Treino HIIT',
      focus: 'Queima de Gordura',
      durationMin: 30,
      time: '06:30',
      clientName: 'Lucas Ferreira',
    },
  ],
  '2025-01-22': [
    {
      id: 'w7',
      title: 'Musculação',
      focus: 'Costas e Bíceps',
      durationMin: 90,
      time: '17:00',
      clientName: 'Fernanda Alves',
    },
  ],
  '2025-01-25': [
    {
      id: 'w8',
      title: 'Aeróbico',
      focus: 'Cardio',
      durationMin: 45,
      time: '08:30',
      clientName: 'Roberto Silva',
    },
    {
      id: 'w9',
      title: 'Pilates',
      focus: 'Core',
      durationMin: 50,
      time: '16:00',
      clientName: 'Juliana Martins',
    },
  ],
};

export const trainingsMock = {
  getMonthlyMarks(year: number, month: number): MarkedDates {
    const marks: MarkedDates = {};
    
    // Gera algumas datas aleatórias para o mês atual
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();
    
    // Se for o mês atual, usa as datas mockadas
    if (year === currentYear && month === currentMonth) {
      Object.keys(MOCK_WORKOUTS).forEach(date => {
        const workoutDate = new Date(date);
        if (workoutDate.getFullYear() === year && workoutDate.getMonth() === month) {
          const dayKey = date.substring(8, 10);
          const dayStr = dayKey.padStart(2, '0');
          const monthStr = (month + 1).toString().padStart(2, '0');
          const fullDate = `${year}-${monthStr}-${dayStr}`;
          
          marks[fullDate] = {
            marked: true,
            dots: [
              {
                color: '#007AFF',
              },
            ],
          };
        }
      });
    } else {
      // Para outros meses, gera algumas datas aleatórias
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const randomDays = [5, 12, 18, 25, 28]; // Dias fixos para simplicidade
      
      randomDays.forEach(day => {
        if (day <= daysInMonth) {
          const dayStr = day.toString().padStart(2, '0');
          const monthStr = (month + 1).toString().padStart(2, '0');
          const fullDate = `${year}-${monthStr}-${dayStr}`;
          
          marks[fullDate] = {
            marked: true,
            dots: [
              {
                color: '#007AFF',
              },
            ],
          };
        }
      });
    }
    
    return marks;
  },

  getDayWorkouts(dateString: string): Workout[] {
    // Converte a data para o formato esperado
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    
    return MOCK_WORKOUTS[formattedDate] || [];
  },

  // Método auxiliar para gerar treinos mock para qualquer data
  generateMockWorkoutsForDate(dateString: string): Workout[] {
    const workouts: Workout[] = [];
    const workoutTypes = [
      {title: 'Musculação', focus: 'Força', durationMin: 90},
      {title: 'Cardio', focus: 'Condicionamento', durationMin: 45},
      {title: 'Pilates', focus: 'Flexibilidade', durationMin: 50},
      {title: 'HIIT', focus: 'Queima de Gordura', durationMin: 30},
      {title: 'CrossFit', focus: 'Funcional', durationMin: 60},
    ];
    
    const clients = [
      'João Silva', 'Maria Santos', 'Carlos Oliveira', 'Ana Costa',
      'Pedro Lima', 'Lucas Ferreira', 'Fernanda Alves', 'Roberto Silva',
    ];
    
    const times = ['06:00', '07:00', '08:00', '09:00', '17:00', '18:00', '19:00'];
    
    // Gera 1-3 treinos aleatórios para a data
    const numWorkouts = Math.floor(Math.random() * 3) + 1;
    
    for (let i = 0; i < numWorkouts; i++) {
      const workoutType = workoutTypes[Math.floor(Math.random() * workoutTypes.length)];
      const client = clients[Math.floor(Math.random() * clients.length)];
      const time = times[Math.floor(Math.random() * times.length)];
      
      workouts.push({
        id: `w-${dateString}-${i}`,
        title: workoutType.title,
        focus: workoutType.focus,
        durationMin: workoutType.durationMin,
        time,
        clientName: client,
      });
    }
    
    return workouts.sort((a, b) => a.time.localeCompare(b.time));
  },
};

