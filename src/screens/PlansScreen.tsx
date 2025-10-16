import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import {globalStyles} from '../styles/globals';

const PlansScreen: React.FC = () => {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Header title="Planos" />
      <EmptyState
        icon="document-text-outline"
        title="Planos de Treino"
        subtitle="Crie e gerencie planos de treino personalizados para seus alunos."
      />
    </SafeAreaView>
  );
};

export default PlansScreen;

