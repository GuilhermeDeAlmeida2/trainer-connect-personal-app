import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Header from '../components/Header';
import EmptyState from '../components/EmptyState';
import {globalStyles} from '../styles/globals';

const ScheduleScreen: React.FC = () => {
  return (
    <SafeAreaView style={globalStyles.container}>
      <Header title="Agenda" />
      <EmptyState
        icon="calendar-outline"
        title="Agenda"
        subtitle="Visualize e gerencie sua agenda de treinos e compromissos."
      />
    </SafeAreaView>
  );
};

export default ScheduleScreen;

