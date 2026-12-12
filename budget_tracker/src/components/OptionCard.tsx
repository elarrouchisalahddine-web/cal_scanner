import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';

// The selectable card used across onboarding (same as _GenderOption / activity options).
interface Props {
  label: string;
  subtitle?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  leading?: string;
  selected: boolean;
  onPress: () => void;
}

export function OptionCard({ label, subtitle, icon, leading, selected, onPress }: Props) {
  const tint = selected ? AppColors.pureBlack : AppColors.grey;
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.card, selected && styles.selected]}
    >
      {icon ? <Ionicons name={icon} size={24} color={tint} /> : null}
      {leading ? <Text style={[styles.leading, { color: tint }]}>{leading}</Text> : null}
      <View style={styles.texts}>
        <Text style={[Typography.headlineSmall, { color: tint }]}>{label}</Text>
        {subtitle ? <Text style={[Typography.bodySmall, { color: AppColors.grey }]}>{subtitle}</Text> : null}
      </View>
      {selected ? (
        <View style={styles.check}>
          <Ionicons name="checkmark" size={13} color={AppColors.white} />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: AppColors.white, borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 18,
    borderWidth: 0.5, borderColor: AppColors.border,
  },
  selected: { borderWidth: 2, borderColor: AppColors.black },
  texts: { flex: 1 },
  leading: { width: 36, fontSize: 16, fontWeight: '700' },
  check: {
    width: 20, height: 20, borderRadius: 10, backgroundColor: AppColors.pureBlack,
    alignItems: 'center', justifyContent: 'center',
  },
});
