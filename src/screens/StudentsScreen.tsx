import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StudentsStackParamList, Student } from '../navigation/types';
import { useStudentsStore } from '../state/students.store';
import Header from '../components/Header';
import StudentCard from '../components/StudentCard';
import EmptyState from '../components/EmptyState';
import { globalStyles } from '../styles/globals';
import { theme } from '../styles/theme';

type StudentsScreenNavigationProp = NativeStackNavigationProp<StudentsStackParamList, 'StudentsList'>;

const StudentsScreen: React.FC = () => {
  const navigation = useNavigation<StudentsScreenNavigationProp>();
  const { students, loading, error, init, reloadStudents } = useStudentsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    init();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await reloadStudents();
    setRefreshing(false);
  };

  const handleStudentPress = (student: Student) => {
    navigation.navigate('StudentDetails', { studentId: student.id });
  };

  const handleAddStudent = () => {
    navigation.navigate('StudentEdit', {});
  };

  // Filtrar alunos baseado na busca
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (student.goal && student.goal.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const renderStudentCard = ({ item }: { item: Student }) => (
    <StudentCard student={item} onPress={handleStudentPress} />
  );

  const renderEmptyState = () => (
    <EmptyState
      icon="people-outline"
      title={searchQuery ? "Nenhum aluno encontrado" : "Nenhum aluno cadastrado"}
      subtitle={
        searchQuery
          ? "Tente ajustar sua busca"
          : "Adicione seu primeiro aluno para começar a acompanhar os treinos"
      }
    />
  );

  const renderSearchBar = () => (
    <View style={styles.searchContainer}>
      <View style={styles.searchInputContainer}>
        <Ionicons name="search" size={20} color={theme.colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Buscar alunos..."
          placeholderTextColor={theme.colors.textSecondary}
          accessibilityLabel="Campo de busca de alunos"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearchQuery('')}
            style={styles.clearButton}
            accessibilityLabel="Limpar busca">
            <Ionicons name="close-circle" size={20} color={theme.colors.textSecondary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={globalStyles.container}>
      <Header title="Alunos" />
      
      {renderSearchBar()}

      <View style={styles.content}>
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity onPress={init} style={styles.retryButton}>
              <Text style={styles.retryButtonText}>Tentar novamente</Text>
            </TouchableOpacity>
          </View>
        )}

        <FlatList
          data={filteredStudents}
          renderItem={renderStudentCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={theme.colors.primary}
            />
          }
          ListEmptyComponent={renderEmptyState}
        />
      </View>

      {/* FAB para adicionar aluno */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleAddStudent}
        accessibilityLabel="Adicionar novo aluno"
        accessibilityRole="button">
        <Ionicons name="add" size={24} color={theme.colors.surface} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: 8,
    marginRight: 8,
  },
  clearButton: {
    padding: 4,
  },
  listContainer: {
    paddingBottom: 100, // Espaço para o FAB
  },
  errorContainer: {
    backgroundColor: `${theme.colors.error}15`,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: `${theme.colors.error}30`,
  },
  errorText: {
    fontSize: 14,
    color: theme.colors.error,
    marginBottom: 12,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: theme.colors.error,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignSelf: 'center',
  },
  retryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.surface,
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

export default StudentsScreen;

