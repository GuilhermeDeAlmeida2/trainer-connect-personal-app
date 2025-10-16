import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import {globalStyles} from '../styles/globals';

const BillingScreen: React.FC = () => {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Header title="Financeiro" />
      <EmptyState
        icon="card-outline"
        title="Financeiro"
        subtitle="Acompanhe pagamentos, receitas e relatórios financeiros."
      />
    </SafeAreaView>
  );
};

export default BillingScreen;

