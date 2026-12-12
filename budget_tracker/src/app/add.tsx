import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { AppColors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useOnboardingStore } from '@/features/onboarding/presentation/onboardingStore';
import { useExpenseLog } from '@/features/expenses/presentation/expenseLogStore';
import { newExpenseId } from '@/features/expenses/domain/expense';
import { timestampFor } from '@/features/expenses/presentation/timestampFor';
import { ExpenseForm, type ExpenseDraft } from '@/features/expenses/presentation/widgets/ExpenseForm';

export default function AddExpense() {
  const currency = useOnboardingStore((s) => s.budget?.currency ?? 'USD');
  const [draft, setDraft] = useState<ExpenseDraft | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    const { selectedDate, add } = useExpenseLog.getState();
    const saved = await add({ id: newExpenseId(), ...draft, timestamp: timestampFor(selectedDate) });
    setSaving(false);
    if (saved) router.back();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="Add expense" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={{ padding: 20 }} keyboardShouldPersistTaps="handled">
          <ExpenseForm currency={currency} onChange={setDraft} />
        </ScrollView>
        <View style={{ padding: 20 }}>
          <AppButton text="Save expense" onPress={save} disabled={!draft} loading={saving} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: AppColors.scaffold } });
