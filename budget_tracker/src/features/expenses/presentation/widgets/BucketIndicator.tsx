import { StyleSheet, Text, View } from 'react-native';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { ProgressRing } from '@/components/ProgressRing';

// Small ring + label, like MacroIndicator (Protein / Fats / Carbs).
interface Props {
  label: string;
  value: string;
  goal: string;
  percent: number;
  color: string;
}

export function BucketIndicator({ label, value, goal, percent, color }: Props) {
  const over = percent > 1;
  return (
    <View style={styles.wrap}>
      <ProgressRing size={64} strokeWidth={6} percent={percent} color={over ? AppColors.danger : color}>
        <Text style={[Typography.titleSmall, { color: over ? AppColors.danger : AppColors.black }]}>
          {Math.round(Math.min(percent, 9.99) * 100)}%
        </Text>
      </ProgressRing>
      <Text style={[Typography.titleMedium, styles.label]}>{label}</Text>
      <Text style={[Typography.bodySmall, { color: AppColors.grey }]} numberOfLines={1}>
        {value} / {goal}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', flex: 1 },
  label: { marginTop: 8 },
});
