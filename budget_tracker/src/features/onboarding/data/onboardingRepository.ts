import AsyncStorage from '@react-native-async-storage/async-storage';
import { fail, ok, type Result } from '@/core/error/failure';
import type { UserBudget } from '../domain/userBudget';

// Local data source — the SharedPreferences equivalent (PreferenceManager in Flutter).
const USER_KEY = 'user_budget';
const ONBOARDING_KEY = 'onboarding_complete';

export const onboardingRepository = {
  async saveUserBudget(budget: UserBudget): Promise<Result<void>> {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(budget));
      return ok(undefined);
    } catch (e) {
      return fail('cache', 'Could not save your budget', e);
    }
  },

  async getUserBudget(): Promise<UserBudget | null> {
    const raw = await AsyncStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as UserBudget) : null;
  },

  async markOnboardingComplete(): Promise<void> {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  },

  async isOnboardingComplete(): Promise<boolean> {
    return (await AsyncStorage.getItem(ONBOARDING_KEY)) === 'true';
  },
};
