import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StudentsStackParamList, Student } from '../navigation/types';
import { useStudentsStore } from '../state/students.store';
import { globalStyles } from '../styles/globals';
import { theme } from '../styles/theme';

type StudentEditScreenRouteProp = RouteProp<StudentsStackParamList, 'StudentEdit'>;
type StudentEditScreenNavigationProp = NativeStackNavigationProp<StudentsStackParamList, 'StudentEdit'>;

const StudentEditScreen: React.FC = () => {
  const navigation = useNavigation<StudentEditScreenNavigationProp>();
  const route = useRoute<StudentEditScreenRouteProp>();
  const { studentId } = route.params;

  const { students, addStudent, updateStudent } = useStudentsStore();
  const [loading, setLoading] = useState(false);

  // Estados do formulário
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [goal, setGoal] = useState('');
  const [notes, setNotes] = useState('');

  const isEditMode = Boolean(studentId);

  useEffect(() => {
    if (isEditMode && studentId) {
      const student = students.find(s => s.id === studentId);
      if (student) {
        setName(student.name);
        setEmail(student.email);
        setAge(student.age?.toString() || '');
        setGoal(student.goal || '');
        setNotes(student.notes || '');
      }
    }
  }, [isEditMode, studentId, students]);

  useEffect(() => {
    navigation.setOptions({
      title: isEditMode ? 'Editar Aluno' : 'Novo Aluno',
    });
  }, [isEditMode]);

  const handleSave = async () => {
    // Validações
    if (!name.trim()) {
      Alert.alert('Erro', 'O nome é obrigatório');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Erro', 'O email é obrigatório');
      return;
    }

    // Validação básica de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Erro', 'Por favor, insira um email válido');
      return;
    }

    // Validação de idade
    if (age && (parseInt(age) < 1 || parseInt(age) > 120)) {
      Alert.alert('Erro', 'Por favor, insira uma idade válida');
      return;
    }

    setLoading(true);

    try {
      const studentData: Partial<Student> = {
        name: name.trim(),
        email: email.trim(),
        age: age ? parseInt(age) : undefined,
        goal: goal.trim() || undefined,
        notes: notes.trim() || undefined,
      };

      if (isEditMode && studentId) {
        await updateStudent(studentId, studentData);
        Alert.alert('Sucesso', 'Aluno atualizado com sucesso');
      } else {
        await addStudent(studentData);
        Alert.alert('Sucesso', 'Aluno criado com sucesso');
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o aluno');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (name.trim() || email.trim() || age.trim() || goal.trim() || notes.trim()) {
      Alert.alert(
        'Descartar alterações?',
        'Você tem alterações não salvas. Deseja descartá-las?',
        [
          { text: 'Continuar editando', style: 'cancel' },
          { text: 'Descartar', style: 'destructive', onPress: () => navigation.goBack() },
        ]
      );
    } else {
      navigation.goBack();
    }
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {/* Informações Pessoais */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informações Pessoais</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nome *</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Nome completo do aluno"
                placeholderTextColor={theme.colors.textSecondary}
                accessibilityLabel="Nome do aluno"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email *</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="email@exemplo.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                placeholderTextColor={theme.colors.textSecondary}
                accessibilityLabel="Email do aluno"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Idade</Text>
              <TextInput
                style={styles.input}
                value={age}
                onChangeText={setAge}
                placeholder="Ex: 25"
                keyboardType="numeric"
                placeholderTextColor={theme.colors.textSecondary}
                accessibilityLabel="Idade do aluno"
              />
            </View>
          </View>

          {/* Objetivos */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Objetivos e Observações</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Objetivo</Text>
              <TextInput
                style={styles.input}
                value={goal}
                onChangeText={setGoal}
                placeholder="Ex: Hipertrofia, Emagrecimento, Força"
                placeholderTextColor={theme.colors.textSecondary}
                accessibilityLabel="Objetivo do aluno"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Observações</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={notes}
                onChangeText={setNotes}
                placeholder="Informações adicionais sobre o aluno..."
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                placeholderTextColor={theme.colors.textSecondary}
                accessibilityLabel="Observações sobre o aluno"
              />
            </View>
          </View>
        </ScrollView>

        {/* Botões de ação */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancel}
            disabled={loading}
            accessibilityLabel="Cancelar"
            accessibilityRole="button">
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.saveButton, loading && styles.saveButtonDisabled]}
            onPress={handleSave}
            disabled={loading}
            accessibilityLabel={isEditMode ? "Atualizar aluno" : "Criar aluno"}
            accessibilityRole="button">
            <Text style={[styles.saveButtonText, loading && styles.saveButtonTextDisabled]}>
              {loading ? 'Salvando...' : (isEditMode ? 'Atualizar' : 'Criar')}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: theme.colors.text,
  },
  textArea: {
    height: 100,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 32,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.background,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.textSecondary,
  },
  saveButton: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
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
});

export default StudentEditScreen;
