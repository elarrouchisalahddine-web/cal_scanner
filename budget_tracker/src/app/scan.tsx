import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { AppButton } from '@/components/AppButton';
import { ScreenHeader } from '@/components/ScreenHeader';
import { useOnboardingStore } from '@/features/onboarding/presentation/onboardingStore';
import { useExpenseLog } from '@/features/expenses/presentation/expenseLogStore';
import { useScanStore } from '@/features/expenses/presentation/scanStore';
import { scanReceipt } from '@/features/expenses/data/expenseRemoteDataSource';
import type { ScannedReceipt } from '@/features/expenses/data/receiptParser';
import { newExpenseId } from '@/features/expenses/domain/expense';
import { timestampFor } from '@/features/expenses/presentation/timestampFor';
import { ExpenseForm, type ExpenseDraft } from '@/features/expenses/presentation/widgets/ExpenseForm';

// Equivalent of ScanResultScreen: AI reads the receipt, user reviews and saves.
export default function Scan() {
  const { uri, base64 } = useScanStore();
  const currency = useOnboardingStore((s) => s.budget?.currency ?? 'USD');
  const [state, setState] = useState<'scanning' | 'done' | 'error'>('scanning');
  const [error, setError] = useState('');
  const [scanned, setScanned] = useState<ScannedReceipt | null>(null);
  const [draft, setDraft] = useState<ExpenseDraft | null>(null);
  const [saving, setSaving] = useState(false);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!base64) return;
    let cancelled = false;
    scanReceipt(base64).then((r) => {
      if (cancelled) return;
      if (r.ok) {
        setScanned(r.value);
        setDraft(r.value);
        setState('done');
      } else {
        setError(r.error.message);
        setState('error');
      }
    });
    return () => { cancelled = true; };
  }, [base64, attempt]);

  const retry = () => {
    setState('scanning');
    setAttempt((n) => n + 1);
  };

  if (!uri) {
    return (
      <SafeAreaView style={styles.safe}>
        <ScreenHeader title="Scan receipt" />
        <Text style={[Typography.bodyMedium, { textAlign: 'center', marginTop: 40 }]}>No photo selected.</Text>
      </SafeAreaView>
    );
  }

  const save = async () => {
    if (!draft) return;
    setSaving(true);
    const { selectedDate, add } = useExpenseLog.getState();
    const okSaved = await add({ id: newExpenseId(), ...draft, timestamp: timestampFor(selectedDate) });
    setSaving(false);
    if (okSaved) {
      useScanStore.getState().clear();
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader title="Scan receipt" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Image source={{ uri }} style={styles.photo} resizeMode="cover" accessibilityLabel="Receipt photo" />
          {state === 'scanning' ? (
            <View style={styles.status}>
              <ActivityIndicator color={AppColors.orange} />
              <Text style={Typography.titleMedium}>Reading your receipt…</Text>
            </View>
          ) : (
            <>
              {state === 'error' ? (
                <View style={styles.errorBox}>
                  <Text style={[Typography.titleMedium, { color: AppColors.danger }]}>{error}</Text>
                  <Text style={Typography.bodySmall}>You can try again or fill in the details yourself.</Text>
                  <AppButton text="Try again" variant="outline" onPress={retry} style={{ marginTop: 8 }} />
                </View>
              ) : null}
              <ExpenseForm key={scanned ? 'scanned' : 'manual'} initial={scanned ?? undefined} currency={currency} onChange={setDraft} />
            </>
          )}
        </ScrollView>
        {state !== 'scanning' ? (
          <View style={styles.bottom}>
            <AppButton text="Save expense" onPress={save} disabled={!draft} loading={saving} />
          </View>
        ) : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: AppColors.scaffold },
  content: { padding: 20, gap: 20 },
  photo: { width: '100%', height: 200, borderRadius: 16, backgroundColor: AppColors.primaryGrey },
  status: { alignItems: 'center', gap: 10, paddingVertical: 30 },
  errorBox: { backgroundColor: AppColors.white, borderRadius: 12, padding: 14, gap: 4, borderWidth: 0.5, borderColor: AppColors.danger },
  bottom: { padding: 20 },
});
