import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { onboardingRepository } from '@/features/onboarding/data/onboardingRepository';

// Splash: short pause, then onboarding or home (same as SplashScreen in Flutter).
export default function Splash() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [done] = await Promise.all([
        onboardingRepository.isOnboardingComplete(),
        new Promise((r) => setTimeout(r, 1200)),
      ]);
      if (!cancelled) router.replace(done ? '/home' : '/onboarding');
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <View style={styles.wrap}>
      <View style={styles.logo}>
        <Ionicons name="wallet" size={56} color={AppColors.orange} />
      </View>
      <Text style={[Typography.headlineMedium, { marginTop: 16 }]}>Budget AI</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: AppColors.scaffold },
  logo: {
    width: 120, height: 120, borderRadius: 60, backgroundColor: AppColors.pureBlack,
    alignItems: 'center', justifyContent: 'center',
  },
});
