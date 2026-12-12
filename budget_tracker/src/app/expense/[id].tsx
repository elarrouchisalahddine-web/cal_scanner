import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { AppButton } from '@/components/AppButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useOnboardingStore } from '@/features/onboarding/presentation/onboardingStore';
import { useExpenseLog } from '@/features/expenses/presentation/expenseLogStore';
import { ExpenseForm, type ExpenseDraft } from '@/features/expenses/presentation/widgets/ExpenseForm';

const confirm = (msg: string) =>
  Platform.OS === 'web'
    ? Promise.resolve(window.confirm(msg))
    : new Promise<boolean>((resolve) =>
        Alert.alert('Delete expense', msg, [
          { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
          { text: 'Delete', style: 'destructive', onPress: () => resolve(true) },
        ]),
      );

// Equivalent of MealDetailScreen: edit or delete one entry.
export default function ExpenseDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const expense = useExpenseLog((s) => s.all.find((e) => e.id === id));
  const currency = useOnboardingStore((s) => s.budget?.currency ?? 'USD');
  const [draft, setDraft] = useState<ExpenseDraft | null>(expense ?? null);
  const [saving, setSaving] = useState(false);

  if (!expense) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader title="Expense" />
        <Text style={[Typography.bodyMedium, { textAlign: 'center', marginTop: 40 }]}>This expense no longer exists.</Text>
      </SafeAreaView>
    );
  }

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    const saved = await useExpenseLog.getState().update({ ...expense, ...draft });
    setSaving(false);
    if (saved) router.back();
  };

  const remove = async () => {
    if (!(await confirm(`Delete "${expense.name}"?`))) return;
    if (await useExpenseLog.getState().remove(expense.id)) router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="Expense" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
          <Text style={[Typography.bodySmall, styles.date]}>{new Date(expense.timestamp).toLocaleString()}</Text>
          <ExpenseForm initial={expense} currency={currency} onChange={setDraft} />
        </ScrollView>
        <View style={styles.bottom}>
          <AppButton text="Delete" variant="outline" onPress={remove} style={{ flex: 1 }} />
          <AppButton text="Save" onPress={save} disabled={!draft} loading={saving} style={{ flex: 1 }} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: AppColors.scaffold },
  date: { color: AppColors.grey, textAlign: 'center', marginBottom: 12 },
  bottom: { flexDirection: 'row', gap: 12, padding: 20 },
});
