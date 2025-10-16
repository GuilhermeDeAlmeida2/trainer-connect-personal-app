import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StudentsStackParamList, Student, StudentWorkout } from '../navigation/types';
import { useStudentsStore } from '../state/students.store';
import SectionHeader from '../components/SectionHeader';
import WorkoutItem from '../components/WorkoutItem';
import WorkoutFormModal from '../components/WorkoutFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import { globalStyles } from '../styles/globals';
import { theme } from '../styles/theme';

type StudentDetailsScreenRouteProp = RouteProp<StudentsStackParamList, 'StudentDetails'>;
type StudentDetailsScreenNavigationProp = NativeStackNavigationProp<StudentsStackParamList, 'StudentDetails'>;

const StudentDetailsScreen: React.FC = () => {
  const navigation = useNavigation<StudentDetailsScreenNavigationProp>();
  const route = useRoute<StudentDetailsScreenRouteProp>();
  const { studentId } = route.params;

  const {
    students,
    workoutsByStudent,
    loading,
    error,
    updateStudent,
    removeStudent,
    addWorkout,
    updateWorkout,
    removeWorkout,
    reloadStudent,
  } = useStudentsStore();

  const [student, setStudent] = useState<Student | undefined>();
  const [workouts, setWorkouts] = useState<StudentWorkout[]>([]);
  const [showWorkoutModal, setShowWorkoutModal] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<StudentWorkout | undefined>();
  const [showDeleteStudentDialog, setShowDeleteStudentDialog] = useState(false);
  const [showDeleteWorkoutDialog, setShowDeleteWorkoutDialog] = useState(false);
  const [workoutToDelete, setWorkoutToDelete] = useState<StudentWorkout | undefined>();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const foundStudent = students.find(s => s.id === studentId);
    setStudent(foundStudent);
    setWorkouts(workoutsByStudent[studentId] || []);
  }, [studentId, students, workoutsByStudent]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={handleEditStudent}
            style={styles.headerActionButton}
            accessibilityLabel="Editar aluno"
            accessibilityRole="button">
            <Ionicons name="pencil" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setShowDeleteStudentDialog(true)}
            style={styles.headerActionButton}
            accessibilityLabel="Excluir aluno"
            accessibilityRole="button">
            <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [student]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await reloadStudent(studentId);
    setRefreshing(false);
  };

  const handleEditStudent = () => {
    navigation.navigate('StudentEdit', { studentId });
  };

  const handleDeleteStudent = async () => {
    try {
      await removeStudent(studentId);
      setShowDeleteStudentDialog(false);
      Alert.alert('Sucesso', 'Aluno excluído com sucesso');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir o aluno');
    }
  };

  const handleAddWorkout = () => {
    setEditingWorkout(undefined);
    setShowWorkoutModal(true);
  };

  const handleEditWorkout = (workout: StudentWorkout) => {
    setEditingWorkout(workout);
    setShowWorkoutModal(true);
  };

  const handleDeleteWorkout = (workout: StudentWorkout) => {
    setWorkoutToDelete(workout);
    setShowDeleteWorkoutDialog(true);
  };

  const confirmDeleteWorkout = async () => {
    if (!workoutToDelete) return;

    try {
      await removeWorkout(studentId, workoutToDelete.id);
      setShowDeleteWorkoutDialog(false);
      setWorkoutToDelete(undefined);
      Alert.alert('Sucesso', 'Treino excluído com sucesso');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível excluir o treino');
    }
  };

  const handleSaveWorkout = async (workoutData: Partial<StudentWorkout>) => {
    try {
      if (editingWorkout) {
        await updateWorkout(studentId, editingWorkout.id, workoutData);
        Alert.alert('Sucesso', 'Treino atualizado com sucesso');
      } else {
        await addWorkout(studentId, workoutData);
        Alert.alert('Sucesso', 'Treino criado com sucesso');
      }
      setShowWorkoutModal(false);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o treino');
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const getRelativeTime = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Hoje';
    if (diffInDays === 1) return 'Ontem';
    if (diffInDays < 7) return `${diffInDays}d atrás`;
    if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `${weeks}w atrás`;
    }
    const months = Math.floor(diffInDays / 30);
    return `${months}mo atrás`;
  };

  if (!student) {
    return (
      <SafeAreaView style={globalStyles.container}>
        <View style={styles.centerContainer}>
          <EmptyState
            icon="person-outline"
            title="Aluno não encontrado"
            subtitle="O aluno solicitado não foi encontrado"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
          />
        }>
        
        {/* Informações do Aluno */}
        <View style={styles.studentInfoContainer}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {student.name.split(' ').map(word => word.charAt(0).toUpperCase()).slice(0, 2).join('')}
            </Text>
          </View>
          
          <View style={styles.studentDetails}>
            <Text style={styles.studentName}>{student.name}</Text>
            <Text style={styles.studentEmail}>{student.email}</Text>
            
            {student.age && (
              <Text style={styles.studentInfo}>Idade: {student.age} anos</Text>
            )}
            
            {student.goal && (
              <Text style={styles.studentInfo}>Objetivo: {student.goal}</Text>
            )}
            
            <Text style={styles.studentInfo}>
              Cadastrado em {formatDate(student.createdAt)}
            </Text>
            
            <Text style={styles.studentInfo}>
              Última atualização: {getRelativeTime(student.updatedAt)}
            </Text>
          </View>
        </View>

        {/* Notas */}
        {student.notes && (
          <View style={styles.section}>
            <SectionHeader title="Observações" />
            <View style={styles.notesContainer}>
              <Text style={styles.notesText}>{student.notes}</Text>
            </View>
          </View>
        )}

        {/* Treinos */}
        <View style={styles.section}>
          <SectionHeader
            title="Treinos"
            subtitle={`${workouts.length} treino${workouts.length !== 1 ? 's' : ''} registrado${workouts.length !== 1 ? 's' : ''}`}
            action={
              <TouchableOpacity
                onPress={handleAddWorkout}
                style={styles.addWorkoutButton}
                accessibilityLabel="Adicionar treino">
                <Ionicons name="add" size={16} color={theme.colors.primary} />
                <Text style={styles.addWorkoutButtonText}>Adicionar</Text>
              </TouchableOpacity>
            }
          />

          {workouts.length === 0 ? (
            <View style={styles.emptyWorkoutsContainer}>
              <EmptyState
                icon="fitness-outline"
                title="Nenhum treino registrado"
                subtitle="Adicione o primeiro treino para este aluno"
              />
            </View>
          ) : (
            <View style={styles.workoutsList}>
              {workouts.map((workout) => (
                <WorkoutItem
                  key={workout.id}
                  workout={workout}
                  onEdit={handleEditWorkout}
                  onDelete={handleDeleteWorkout}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Botão flutuante para adicionar treino */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleAddWorkout}
        accessibilityLabel="Adicionar novo treino"
        accessibilityRole="button">
        <Ionicons name="add" size={24} color={theme.colors.surface} />
      </TouchableOpacity>

      {/* Modal de formulário de treino */}
      <WorkoutFormModal
        visible={showWorkoutModal}
        studentId={studentId}
        workout={editingWorkout}
        onSave={handleSaveWorkout}
        onCancel={() => setShowWorkoutModal(false)}
      />

      {/* Dialog de confirmação para excluir aluno */}
      <ConfirmDialog
        visible={showDeleteStudentDialog}
        title="Excluir Aluno"
        message={`Tem certeza que deseja excluir ${student.name}? Esta ação também removerá todos os treinos registrados e não pode ser desfeita.`}
        confirmText="Excluir"
        cancelText="Cancelar"
        type="danger"
        onConfirm={handleDeleteStudent}
        onCancel={() => setShowDeleteStudentDialog(false)}
      />

      {/* Dialog de confirmação para excluir treino */}
      <ConfirmDialog
        visible={showDeleteWorkoutDialog}
        title="Excluir Treino"
        message="Tem certeza que deseja excluir este treino? Esta ação não pode ser desfeita."
        confirmText="Excluir"
        cancelText="Cancelar"
        type="danger"
        onConfirm={confirmDeleteWorkout}
        onCancel={() => {
          setShowDeleteWorkoutDialog(false);
          setWorkoutToDelete(undefined);
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  headerActionButton: {
    padding: 8,
  },
  studentInfoContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '600',
    color: theme.colors.surface,
  },
  studentDetails: {
    flex: 1,
  },
  studentName: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  studentEmail: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginBottom: 8,
  },
  studentInfo: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 2,
  },
  section: {
    marginBottom: 24,
  },
  notesContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  notesText: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 22,
  },
  addWorkoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: `${theme.colors.primary}15`,
    borderRadius: 6,
  },
  addWorkoutButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.primary,
    marginLeft: 4,
  },
  emptyWorkoutsContainer: {
    marginTop: 16,
  },
  workoutsList: {
    marginTop: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default StudentDetailsScreen;
