import React, {useState, useEffect} from 'react';
import {View, StyleSheet} from 'react-native';
import {Calendar, DateData} from 'react-native-calendars';
import {theme} from '../styles/theme';
import {trainingsMock} from '../services/trainings.mock';

interface CalendarCardProps {
  onSelectDate?: (dateString: string, workouts: any[]) => void;
}

const CalendarCard: React.FC<CalendarCardProps> = ({onSelectDate}) => {
  const [markedDates, setMarkedDates] = useState({});
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    loadMonthlyMarks();
  }, [currentDate]);

  const loadMonthlyMarks = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const marks = trainingsMock.getMonthlyMarks(year, month);
    setMarkedDates(marks);
  };

  const handleDayPress = (day: DateData) => {
    const dateString = day.dateString;
    const workouts = trainingsMock.getDayWorkouts(dateString);
    
    if (onSelectDate) {
      onSelectDate(dateString, workouts);
    }
  };

  const handleMonthChange = (month: DateData) => {
    setCurrentDate(new Date(month.year!, month.month! - 1, 1));
  };

  return (
    <View style={styles.container}>
      <Calendar
        current={currentDate.toISOString().split('T')[0]}
        onDayPress={handleDayPress}
        onMonthChange={handleMonthChange}
        markedDates={markedDates}
        markingType="dot"
        theme={{
          backgroundColor: theme.colors.surface,
          calendarBackground: theme.colors.surface,
          textSectionTitleColor: theme.colors.text,
          selectedDayBackgroundColor: theme.colors.primary,
          selectedDayTextColor: theme.colors.surface,
          todayTextColor: theme.colors.primary,
          dayTextColor: theme.colors.text,
          textDisabledColor: theme.colors.textSecondary,
          dotColor: theme.colors.primary,
          selectedDotColor: theme.colors.surface,
          arrowColor: theme.colors.primary,
          disabledArrowColor: theme.colors.textSecondary,
          monthTextColor: theme.colors.text,
          indicatorColor: theme.colors.primary,
          textDayFontWeight: '500',
          textMonthFontWeight: '600',
          textDayHeaderFontWeight: '600',
          textDayFontSize: 16,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 14,
        }}
        style={styles.calendar}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    margin: theme.spacing.md,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  calendar: {
    borderRadius: theme.borderRadius.md,
  },
});

export default CalendarCard;

