import { useMemo } from 'react';
import { ActivityIndicator, Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect, router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { useOnboardingStore } from '@/features/onboarding/presentation/onboardingStore';
import { useExpenseLog } from '@/features/expenses/presentation/expenseLogStore';
import { useScanStore } from '@/features/expenses/presentation/scanStore';
import { expensesForDay, summarize } from '@/features/expenses/domain/summaries';
import { WeekDatePicker } from '@/features/expenses/presentation/widgets/WeekDatePicker';
import { DailyTracker } from '@/features/expenses/presentation/widgets/DailyTracker';
import { ExpenseListItem } from '@/features/expenses/presentation/widgets/ExpenseListItem';

const notify = (title: string, msg: string) =>
  Platform.OS === 'web' ? window.alert(`${title}\n${msg}`) : Alert.alert(title, msg);

export default function Home() {
  const budget = useOnboardingStore((s) => s.budget);
  const budgetLoaded = useOnboardingStore((s) => s.loaded);
  const { all, selectedDate, isLoading, selectDate } = useExpenseLog();

  const dayExpenses = useMemo(() => expensesForDay(all, selectedDate), [all, selectedDate]);
  const summary = useMemo(() => summarize(all, selectedDate), [all, selectedDate]);

  if (!budget) {
    // Still loading from storage on first render; if nothing is saved, go set it up.
    return budgetLoaded ? (
      <Redirect href="/onboarding" />
    ) : (
      <View style={styles.loading}><ActivityIndicator /></View>
    );
  }

  const pick = async (source: 'camera' | 'library') => {
    const opts: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], base64: true, quality: 0.5 };
    if (source === 'camera') {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) return notify('Camera access needed', 'Allow camera access to scan receipts.');
    }
    const result = source === 'camera'
      ? await ImagePicker.launchCameraAsync(opts)
      : await ImagePicker.launchImageLibraryAsync(opts);
    const asset = result.canceled ? null : result.assets[0];
    if (!asset) return;
    if (!asset.base64) return notify('Could not read photo', 'Please try another photo.');
    useScanStore.getState().setPhoto(asset.uri, asset.base64);
    router.push('/scan');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={[Typography.displaySmall, { fontSize: 21 }]} accessibilityRole="header">Budget Tracker</Text>
        <Pressable accessibilityLabel="Edit budget" accessibilityRole="button" onPress={() => router.push('/onboarding')} hitSlop={8}>
          <Ionicons name="options-outline" size={24} color={AppColors.black} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 200 }}>
        <WeekDatePicker selectedDate={selectedDate} onDateSelected={selectDate} />
        {isLoading ? (
          <ActivityIndicator style={{ marginTop: 40 }} />
        ) : (
          <>
            <View style={{ height: 24 }} />
            <DailyTracker summary={summary} budget={budget} date={selectedDate} />
            <View style={styles.listHeader}>
              <Text style={Typography.titleMedium}>Expenses</Text>
              <Text style={Typography.titleMedium}>{dayExpenses.length} items</Text>
            </View>
            <View style={styles.list}>
              {dayExpenses.length === 0 ? (
                <View style={styles.empty}>
                  <Ionicons name="receipt-outline" size={28} color={AppColors.grey} />
                  <Text style={[Typography.bodyMedium, { color: AppColors.grey, textAlign: 'center' }]}>
                    Nothing logged for this day.{'\n'}Scan a receipt or add an expense.
                  </Text>
                </View>
              ) : (
                dayExpenses.map((e) => (
                  <ExpenseListItem
                    key={e.id}
                    expense={e}
                    currency={budget.currency}
                    onPress={() => router.push({ pathname: '/expense/[id]', params: { id: e.id } })}
                  />
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>

      <View style={styles.fabs}>
        <Pressable accessibilityLabel="Add expense manually" accessibilityRole="button" style={styles.miniFab} onPress={() => router.push('/add')}>
          <Ionicons name="add" size={24} color={AppColors.black} />
        </Pressable>
        <Pressable accessibilityLabel="Scan receipt from photos" accessibilityRole="button" style={styles.miniFab} onPress={() => pick('library')}>
          <Ionicons name="images-outline" size={22} color={AppColors.black} />
        </Pressable>
        <Pressable accessibilityLabel="Scan receipt with camera" accessibilityRole="button" style={styles.fab} onPress={() => pick('camera')}>
          <Ionicons name="scan-outline" size={30} color={AppColors.white} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const shadow = {
  shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 4,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: AppColors.scaffold },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: AppColors.scaffold },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 10 },
  listHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 30, marginBottom: 16 },
  list: { paddingHorizontal: 20, gap: 10 },
  empty: { alignItems: 'center', gap: 8, paddingVertical: 24 },
  fabs: { position: 'absolute', right: 20, bottom: 32, alignItems: 'center', gap: 12 },
  fab: { width: 60, height: 60, borderRadius: 18, backgroundColor: AppColors.orange, alignItems: 'center', justifyContent: 'center', ...shadow },
  miniFab: { width: 44, height: 44, borderRadius: 22, backgroundColor: AppColors.white, alignItems: 'center', justifyContent: 'center', ...shadow },
});
