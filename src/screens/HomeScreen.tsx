import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import Header from '../components/Header';
import CalendarCard from '../components/CalendarCard';
import {theme} from '../styles/theme';
import {globalStyles} from '../styles/globals';
import {useSession} from '../state/session';
import {Workout} from '../services/trainings.mock';

const HomeScreen: React.FC = () => {
  const {session} = useSession();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedWorkouts, setSelectedWorkouts] = useState<Workout[]>([]);

  const trainerName = session?.trainer.name || 'Coach';

  const handleDateSelect = (dateString: string, workouts: Workout[]) => {
    setSelectedDate(dateString);
    setSelectedWorkouts(workouts);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const renderWorkout = ({item}: {item: Workout}) => (
    <View style={styles.workoutCard}>
      <View style={styles.workoutHeader}>
        <Text style={styles.workoutTitle}>{item.title}</Text>
        <Text style={styles.workoutTime}>{item.time}</Text>
      </View>
      <Text style={styles.workoutFocus}>{item.focus}</Text>
      {item.clientName && (
        <Text style={styles.workoutClient}>Cliente: {item.clientName}</Text>
      )}
      <Text style={styles.workoutDuration}>{item.durationMin} min</Text>
    </View>
  );

  return (
    <SafeAreaView style={globalStyles.container}>
      <Header
        title={`Olá, ${trainerName}`}
        subtitle={new Date().toLocaleDateString('pt-BR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <CalendarCard onSelectDate={handleDateSelect} />

        {selectedDate && (
          <View style={styles.workoutsSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Treinos - {formatDate(selectedDate)}
              </Text>
            </View>

            {selectedWorkouts.length > 0 ? (
              <FlatList
                data={selectedWorkouts}
                renderItem={renderWorkout}
                keyExtractor={item => item.id}
                scrollEnabled={false}
                showsVerticalScrollIndicator={false}
              />
            ) : (
              <View style={styles.emptyWorkouts}>
                <Ionicons
                  name="fitness-outline"
                  size={48}
                  color={theme.colors.textSecondary}
                />
                <Text style={styles.emptyText}>
                  Nenhum treino agendado para este dia
                </Text>
              </View>
            )}
          </View>
        )}

        <TouchableOpacity style={styles.createButton}>
          <Ionicons name="add" size={24} color={theme.colors.surface} />
          <Text style={styles.createButtonText}>Criar Treino</Text>
        </TouchableOpacity>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
  workoutsSection: {
    margin: theme.spacing.md,
  },
  sectionHeader: {
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },
  workoutCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  workoutTitle: {
    ...theme.typography.body,
    fontWeight: '600',
    color: theme.colors.text,
  },
  workoutTime: {
    ...theme.typography.caption,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  workoutFocus: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  workoutClient: {
    ...theme.typography.caption,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  workoutDuration: {
    ...theme.typography.small,
    color: theme.colors.textSecondary,
  },
  emptyWorkouts: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },
  createButton: {
    ...globalStyles.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  createButtonText: {
    ...globalStyles.buttonText,
    marginLeft: theme.spacing.sm,
  },
  bottomSpacing: {
    height: theme.spacing.xl,
  },
});

export default HomeScreen;

