import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StudentsStackParamList } from './types';
import { theme } from '../styles/theme';

// Screens
import StudentsScreen from '../screens/StudentsScreen';
import StudentDetailsScreen from '../screens/StudentDetailsScreen';
import StudentEditScreen from '../screens/StudentEditScreen';

const Stack = createNativeStackNavigator<StudentsStackParamList>();

const StudentsStack: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.text,
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
        },
        headerShadowVisible: true,
        gestureEnabled: true,
        animation: 'slide_from_right',
      }}>
      <Stack.Screen
        name="StudentsList"
        component={StudentsScreen}
        options={{
          title: 'Alunos',
          headerShown: false, // Usar o header customizado do StudentsScreen
        }}
      />
      <Stack.Screen
        name="StudentDetails"
        component={StudentDetailsScreen}
        options={({ route }) => ({
          title: 'Detalhes do Aluno',
        })}
      />
      <Stack.Screen
        name="StudentEdit"
        component={StudentEditScreen}
        options={({ route }) => ({
          title: route.params?.studentId ? 'Editar Aluno' : 'Novo Aluno',
        })}
      />
    </Stack.Navigator>
  );
};

export default StudentsStack;
