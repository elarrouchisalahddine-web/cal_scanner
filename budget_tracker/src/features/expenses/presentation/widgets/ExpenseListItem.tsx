import { Pressable, StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { formatMoney, type CurrencyCode } from '@/core/utils/currency';
import { timeAgo } from '@/core/utils/dates';
import { CATEGORIES, type Expense } from '../../domain/expense';

export function ExpenseListItem({ expense, currency, onPress }: { expense: Expense; currency: CurrencyCode; onPress: () => void }) {
  const cat = CATEGORIES[expense.category];
  const color = cat.bucket === 'needs' ? AppColors.needs : AppColors.wants;
  return (
    <Pressable onPress={onPress} style={styles.card} accessibilityRole="button">
      <View style={[styles.icon, { backgroundColor: `${color}22` }]}>
        <Ionicons name={cat.icon} size={20} color={color} />
      </View>
      <View style={styles.texts}>
        <Text style={[Typography.headlineSmall]} numberOfLines={1}>{expense.name}</Text>
        <Text style={[Typography.bodySmall, { color: AppColors.grey }]}>
          {cat.label} · {timeAgo(new Date(expense.timestamp))}
        </Text>
      </View>
      <Text style={Typography.headlineSmall}>{formatMoney(expense.amount, currency, 2)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: AppColors.white, borderRadius: 14,
    borderWidth: 1, borderColor: AppColors.primaryGrey,
    paddingHorizontal: 16, paddingVertical: 12,
  },
  icon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  texts: { flex: 1 },
});
