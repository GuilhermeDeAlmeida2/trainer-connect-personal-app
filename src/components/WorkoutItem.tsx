import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StudentWorkout } from '../navigation/types';
import { theme } from '../styles/theme';

interface WorkoutItemProps {
  workout: StudentWorkout;
  onEdit: (workout: StudentWorkout) => void;
  onDelete: (workout: StudentWorkout) => void;
}

const WorkoutItem: React.FC<WorkoutItemProps> = ({ workout, onEdit, onDelete }) => {
  // Função para formatar data
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  // Função para formatar duração
  const formatDuration = (minutes?: number): string => {
    if (!minutes) return '';
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}min` : `${hours}h`;
  };

  // Função para formatar RPE
  const formatRPE = (rpe?: number): string => {
    if (!rpe) return '';
    return `RPE ${rpe}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={1}>
            {workout.title}
          </Text>
          {workout.completed && (
            <View style={styles.completedBadge}>
              <Ionicons name="checkmark-circle" size={16} color={theme.colors.success} />
              <Text style={styles.completedText}>Concluído</Text>
            </View>
          )}
        </View>

        <View style={styles.metadata}>
          <View style={styles.metadataItem}>
            <Ionicons name="calendar-outline" size={14} color={theme.colors.textSecondary} />
            <Text style={styles.metadataText}>{formatDate(workout.date)}</Text>
          </View>

          {workout.durationMin && (
            <View style={styles.metadataItem}>
              <Ionicons name="time-outline" size={14} color={theme.colors.textSecondary} />
              <Text style={styles.metadataText}>{formatDuration(workout.durationMin)}</Text>
            </View>
          )}

          {workout.focus && (
            <View style={styles.metadataItem}>
              <Ionicons name="fitness-outline" size={14} color={theme.colors.textSecondary} />
              <Text style={styles.metadataText}>{workout.focus}</Text>
            </View>
          )}

          {workout.rpe && (
            <View style={styles.metadataItem}>
              <Ionicons name="speedometer-outline" size={14} color={theme.colors.textSecondary} />
              <Text style={styles.metadataText}>{formatRPE(workout.rpe)}</Text>
            </View>
          )}
        </View>

        {workout.notes && (
          <Text style={styles.notes} numberOfLines={2}>
            {workout.notes}
          </Text>
        )}

        {workout.exercises && workout.exercises.length > 0 && (
          <Text style={styles.exercisesCount}>
            {workout.exercises.length} exercício{workout.exercises.length !== 1 ? 's' : ''}
          </Text>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onEdit(workout)}
          accessibilityLabel="Editar treino"
          accessibilityRole="button">
          <Ionicons name="pencil" size={18} color={theme.colors.primary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => onDelete(workout)}
          accessibilityLabel="Excluir treino"
          accessibilityRole="button">
          <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    flex: 1,
    marginRight: 8,
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${theme.colors.success}15`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  completedText: {
    fontSize: 12,
    fontWeight: '500',
    color: theme.colors.success,
    marginLeft: 4,
  },
  metadata: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
    gap: 12,
  },
  metadataItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metadataText: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginLeft: 4,
  },
  notes: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 18,
    marginBottom: 8,
  },
  exercisesCount: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'column',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});

export default WorkoutItem;
