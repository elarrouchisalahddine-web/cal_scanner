import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { AppColors } from '@/theme/colors';
import { AppButton } from '@/components/AppButton';
import { BackButton } from '@/components/BackButton';
import { parseAmount } from '@/core/utils/currency';
import { useOnboardingStore } from './onboardingStore';
import { CurrencyStep } from './steps/CurrencyStep';
import { MoneyStep } from './steps/MoneyStep';
import { StyleStep } from './steps/StyleStep';
import { GoalStep } from './steps/GoalStep';
import { BudgetResultStep } from './steps/BudgetResultStep';

const STEPS = [
  () => <CurrencyStep />,
  () => (
    <MoneyStep
      field="monthlyIncome"
      title={"What's your\nmonthly income?"}
      subtitle="Your take-home pay after taxes"
      hint="Only stored on this device"
    />
  ),
  () => (
    <MoneyStep
      field="fixedBills"
      title={'How much are your\nfixed bills?'}
      subtitle="Rent, loans, phone, subscriptions — things you pay every month"
      hint="Enter 0 if you have none"
    />
  ),
  () => <StyleStep />,
  () => <GoalStep />,
  () => <BudgetResultStep />,
];
const LAST = STEPS.length - 1;

export function OnboardingScreen() {
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState(false);
  const income = useOnboardingStore((s) => s.monthlyIncome);
  const bills = useOnboardingStore((s) => s.fixedBills);

  const canContinue =
    (page !== 1 || parseAmount(income) > 0) && (page !== 2 || parseAmount(bills) >= 0);

  const next = async () => {
    if (page === LAST) {
      await useOnboardingStore.getState().complete();
      router.replace('/home');
      return;
    }
    if (page === LAST - 1) {
      setBusy(true);
      await useOnboardingStore.getState().saveAndCalculate();
      setBusy(false);
    }
    setPage((p) => p + 1);
  };

  const Step = STEPS[page];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.top}>
        <View style={{ opacity: page === 0 ? 0 : 1 }} pointerEvents={page === 0 ? 'none' : 'auto'}>
          <BackButton onPress={() => setPage((p) => Math.max(0, p - 1))} />
        </View>
        <View
          style={styles.track}
          accessibilityRole="progressbar"
          accessibilityValue={{ min: 1, max: STEPS.length, now: page + 1 }}
        >
          <View style={[styles.fill, { width: `${((page + 1) / STEPS.length) * 100}%` }]} />
        </View>
      </View>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Step key={page} />
        </ScrollView>
        <View style={styles.bottom}>
          <AppButton
            text={page === LAST ? 'Get Started' : 'Continue'}
            onPress={next}
            disabled={!canContinue}
            loading={busy}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: AppColors.scaffold },
  top: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 20, paddingTop: 8 },
  track: { flex: 1, height: 4, borderRadius: 5, backgroundColor: AppColors.lightGrey, marginRight: 40, overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: AppColors.black, borderRadius: 5 },
  content: { padding: 20, paddingTop: 28 },
  bottom: { padding: 20 },
});
