import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Alert} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Ionicons} from '@expo/vector-icons';
import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import {theme} from '../styles/theme';
import {globalStyles} from '../styles/globals';
import {useSession} from '../state/session';

const ProfileScreen: React.FC = () => {
  const {session, signOut} = useSession();

  const handleSignOut = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair da sua conta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: signOut,
        },
      ],
    );
  };

  return (
    <SafeAreaView style={globalStyles.container}>
      <Header title="Perfil" />
      
      <View style={styles.content}>
        <View style={styles.profileInfo}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color={theme.colors.primary} />
          </View>
          <Text style={styles.name}>{session?.trainer.name}</Text>
          <Text style={styles.email}>{session?.trainer.email}</Text>
        </View>

        <EmptyState
          icon="settings-outline"
          title="Configurações"
          subtitle="Gerencie suas configurações e preferências da conta."
        />

        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Ionicons name="log-out-outline" size={24} color={theme.colors.error} />
          <Text style={styles.signOutText}>Sair</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
  },
  profileInfo: {
    alignItems: 'center',
    paddingVertical: theme.spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  name: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  email: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.error,
    borderRadius: theme.borderRadius.md,
    marginTop: 'auto',
    marginBottom: theme.spacing.xl,
  },
  signOutText: {
    ...theme.typography.body,
    color: theme.colors.error,
    fontWeight: '600',
    marginLeft: theme.spacing.sm,
  },
});

export default ProfileScreen;

