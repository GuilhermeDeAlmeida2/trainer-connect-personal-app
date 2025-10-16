import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StudentWorkout } from '../navigation/types';
import { theme } from '../styles/theme';

interface WorkoutFormModalProps {
  visible: boolean;
  studentId: string;
  workout?: StudentWorkout;
  onSave: (workout: Partial<StudentWorkout>) => Promise<void>;
  onCancel: () => void;
}

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  restSec?: number;
}

const WorkoutFormModal: React.FC<WorkoutFormModalProps> = ({
  visible,
  studentId,
  workout,
  onSave,
  onCancel,
}) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [focus, setFocus] = useState('');
  const [durationMin, setDurationMin] = useState('');
  const [notes, setNotes] = useState('');
  const [completed, setCompleted] = useState(false);
  const [rpe, setRpe] = useState('');
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(false);

  // Função para obter data atual no formato YYYY-MM-DD
  const getCurrentDate = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  // Inicializar campos quando modal abrir
  useEffect(() => {
    if (visible) {
      if (workout) {
        // Modo edição
        setTitle(workout.title);
        setDate(workout.date);
        setFocus(workout.focus || '');
        setDurationMin(workout.durationMin?.toString() || '');
        setNotes(workout.notes || '');
        setCompleted(workout.completed || false);
        setRpe(workout.rpe?.toString() || '');
        setExercises(workout.exercises || []);
      } else {
        // Modo criação
        setTitle('');
        setDate(getCurrentDate());
        setFocus('');
        setDurationMin('');
        setNotes('');
        setCompleted(false);
        setRpe('');
        setExercises([]);
      }
    }
  }, [visible, workout]);

  const handleSave = async () => {
    // Validações básicas
    if (!title.trim()) {
      Alert.alert('Erro', 'O título do treino é obrigatório');
      return;
    }

    if (!date) {
      Alert.alert('Erro', 'A data é obrigatória');
      return;
    }

    if (rpe && (parseInt(rpe) < 1 || parseInt(rpe) > 10)) {
      Alert.alert('Erro', 'O RPE deve estar entre 1 e 10');
      return;
    }

    setLoading(true);
    try {
      const workoutData: Partial<StudentWorkout> = {
        studentId,
        title: title.trim(),
        date,
        focus: focus.trim() || undefined,
        durationMin: durationMin ? parseInt(durationMin) : undefined,
        notes: notes.trim() || undefined,
        completed,
        rpe: rpe ? parseInt(rpe) : undefined,
        exercises: exercises.length > 0 ? exercises : undefined,
      };

      await onSave(workoutData);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o treino');
    } finally {
      setLoading(false);
    }
  };

  const addExercise = () => {
    setExercises([...exercises, { name: '', sets: 3, reps: '8-12' }]);
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const updateExercise = (index: number, field: keyof Exercise, value: string | number) => {
    const updatedExercises = [...exercises];
    updatedExercises[index] = { ...updatedExercises[index], [field]: value };
    setExercises(updatedExercises);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onCancel}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onCancel} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
          
          <Text style={styles.title}>
            {workout ? 'Editar Treino' : 'Novo Treino'}
          </Text>
          
          <TouchableOpacity
            onPress={handleSave}
            disabled={loading}
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}>
            <Text style={[styles.saveButtonText, loading && styles.saveButtonTextDisabled]}>
              {loading ? 'Salvando...' : 'Salvar'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Informações Básicas */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Básicas</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Título *</Text>
              <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Ex: Treino A - Peito e Tríceps"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Data *</Text>
              <TextInput
                style={styles.input}
                value={date}
                onChangeText={setDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Foco</Text>
              <TextInput
                style={styles.input}
                value={focus}
                onChangeText={setFocus}
                placeholder="Ex: Hipertrofia, Força, Emagrecimento"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Duração (minutos)</Text>
              <TextInput
                style={styles.input}
                value={durationMin}
                onChangeText={setDurationMin}
                placeholder="Ex: 60"
                keyboardType="numeric"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>
          </View>

          {/* Avaliação */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Avaliação</Text>
            
            <View style={styles.switchGroup}>
              <Text style={styles.label}>Treino Concluído</Text>
              <Switch
                value={completed}
                onValueChange={setCompleted}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={completed ? theme.colors.surface : theme.colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>RPE (1-10)</Text>
              <TextInput
                style={styles.input}
                value={rpe}
                onChangeText={setRpe}
                placeholder="Ex: 8"
                keyboardType="numeric"
                placeholderTextColor={theme.colors.textSecondary}
              />
            </View>
          </View>

          {/* Exercícios */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Exercícios</Text>
              <TouchableOpacity onPress={addExercise} style={styles.addButton}>
                <Ionicons name="add" size={20} color={theme.colors.primary} />
                <Text style={styles.addButtonText}>Adicionar</Text>
              </TouchableOpacity>
            </View>

            {exercises.map((exercise, index) => (
              <View key={index} style={styles.exerciseCard}>
                <View style={styles.exerciseHeader}>
                  <Text style={styles.exerciseTitle}>Exercício {index + 1}</Text>
                  <TouchableOpacity
                    onPress={() => removeExercise(index)}
                    style={styles.removeButton}>
                    <Ionicons name="trash-outline" size={16} color={theme.colors.error} />
                  </TouchableOpacity>
                </View>

                <TextInput
                  style={styles.input}
                  value={exercise.name}
                  onChangeText={(value) => updateExercise(index, 'name', value)}
                  placeholder="Nome do exercício"
                  placeholderTextColor={theme.colors.textSecondary}
                />

                <View style={styles.exerciseRow}>
                  <View style={styles.exerciseInput}>
                    <Text style={styles.label}>Séries</Text>
                    <TextInput
                      style={styles.input}
                      value={exercise.sets.toString()}
                      onChangeText={(value) => updateExercise(index, 'sets', parseInt(value) || 0)}
                      keyboardType="numeric"
                      placeholderTextColor={theme.colors.textSecondary}
                    />
                  </View>

                  <View style={styles.exerciseInput}>
                    <Text style={styles.label}>Reps</Text>
                    <TextInput
                      style={styles.input}
                      value={exercise.reps}
                      onChangeText={(value) => updateExercise(index, 'reps', value)}
                      placeholder="Ex: 8-12"
                      placeholderTextColor={theme.colors.textSecondary}
                    />
                  </View>
                </View>
              </View>
            ))}
          </View>

          {/* Notas */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Notas</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={notes}
              onChangeText={setNotes}
              placeholder="Observações sobre o treino..."
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              placeholderTextColor={theme.colors.textSecondary}
            />
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
  },
  cancelButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  cancelButtonText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  saveButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
  },
  saveButtonDisabled: {
    backgroundColor: theme.colors.textSecondary,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.surface,
  },
  saveButtonTextDisabled: {
    color: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: theme.colors.text,
  },
  textArea: {
    height: 100,
  },
  switchGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: `${theme.colors.primary}15`,
    borderRadius: 8,
  },
  addButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.primary,
    marginLeft: 4,
  },
  exerciseCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  exerciseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  exerciseTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  removeButton: {
    padding: 4,
  },
  exerciseRow: {
    flexDirection: 'row',
    gap: 12,
  },
  exerciseInput: {
    flex: 1,
  },
});

export default WorkoutFormModal;
