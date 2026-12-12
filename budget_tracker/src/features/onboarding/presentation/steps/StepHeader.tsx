import { Text, View } from 'react-native';
import { Typography } from '@/theme/typography';

export function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <View style={{ gap: 10, marginBottom: 28 }}>
      <Text style={Typography.headlineLarge} accessibilityRole="header">{title}</Text>
      <Text style={Typography.bodyMedium}>{subtitle}</Text>
    </View>
  );
}
