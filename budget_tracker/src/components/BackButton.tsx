import { Pressable, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AppColors } from '@/theme/colors';

export function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onPress} style={styles.btn} hitSlop={8}>
      <Ionicons name="arrow-back" size={20} color={AppColors.black} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center',
    backgroundColor: AppColors.white, borderWidth: 0.5, borderColor: AppColors.border,
  },
});
