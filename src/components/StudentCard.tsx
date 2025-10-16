import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Student } from '../navigation/types';
import { theme } from '../styles/theme';

interface StudentCardProps {
  student: Student;
  onPress: (student: Student) => void;
}

const StudentCard: React.FC<StudentCardProps> = ({ student, onPress }) => {
  // Função para gerar iniciais do nome
  const getInitials = (name: string): string => {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');
  };

  // Função para formatar data relativa
  const getRelativeTime = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      return 'Hoje';
    } else if (diffInDays === 1) {
      return 'Ontem';
    } else if (diffInDays < 7) {
      return `${diffInDays}d atrás`;
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `${weeks}w atrás`;
    } else {
      const months = Math.floor(diffInDays / 30);
      return `${months}mo atrás`;
    }
  };

  const displayText = student.goal || student.notes || 'Sem informações adicionais';
  const truncatedText = displayText.length > 50 
    ? `${displayText.substring(0, 50)}...` 
    : displayText;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(student)}
      accessibilityLabel={`Aluno ${student.name}`}
      accessibilityRole="button"
      accessibilityHint="Toque para ver detalhes do aluno">
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{getInitials(student.name)}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {student.name}
        </Text>
        
        <Text style={styles.email} numberOfLines={1}>
          {student.email}
        </Text>
        
        {truncatedText !== 'Sem informações adicionais' && (
          <Text style={styles.description} numberOfLines={2}>
            {truncatedText}
          </Text>
        )}
        
        <Text style={styles.updatedAt}>
          Atualizado há {getRelativeTime(student.updatedAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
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
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.surface,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: theme.colors.text,
    lineHeight: 18,
    marginBottom: 6,
  },
  updatedAt: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
});

export default StudentCard;
