import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AppColors } from '@/theme/colors';
import { Fonts, Typography } from '@/theme/typography';
import { CURRENCIES, parseAmount, type CurrencyCode } from '@/core/utils/currency';
import { CATEGORIES, CATEGORY_KEYS, type Category } from '../../domain/expense';

export interface ExpenseDraft {
  name: string;
  amount: number;
  category: Category;
  note?: string;
}

interface Props {
  initial?: Partial<ExpenseDraft>;
  currency: CurrencyCode;
  onChange: (draft: ExpenseDraft | null) => void; // null when invalid
}

// Shared editable form for scan results, manual entries and the detail screen.
export function ExpenseForm({ initial, currency, onChange }: Props) {
  const [name, setName] = useState(initial?.name ?? '');
  const [amount, setAmount] = useState(initial?.amount != null ? String(initial.amount) : '');
  const [category, setCategory] = useState<Category>(initial?.category ?? 'groceries');
  const [note, setNote] = useState(initial?.note ?? '');

  const emit = (next: Partial<{ name: string; amount: string; category: Category; note: string }>) => {
    const n = next.name ?? name;
    const a = parseAmount(next.amount ?? amount);
    const c = next.category ?? category;
    const o = next.note ?? note;
    onChange(n.trim() && a > 0 ? { name: n.trim(), amount: Math.round(a * 100) / 100, category: c, note: o.trim() || undefined } : null);
  };

  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? currency;

  return (
    <View style={{ gap: 18 }}>
      <View style={styles.amountRow}>
        <Text style={styles.symbol}>{symbol}</Text>
        <TextInput
          style={styles.amount}
          value={amount}
          onChangeText={(v) => { setAmount(v); emit({ amount: v }); }}
          placeholder="0.00"
          placeholderTextColor={AppColors.grey}
          keyboardType="decimal-pad"
          accessibilityLabel="Amount"
        />
      </View>

      <View>
        <Text style={styles.label}>What was it?</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={(v) => { setName(v); emit({ name: v }); }}
          placeholder="e.g. Supermarket"
          placeholderTextColor={AppColors.grey}
          accessibilityLabel="Name"
        />
      </View>

      <View>
        <Text style={styles.label}>Category</Text>
        <View style={styles.chips}>
          {CATEGORY_KEYS.map((key) => {
            const selected = key === category;
            return (
              <Pressable
                key={key}
                accessibilityRole="radio"
                accessibilityState={{ selected }}
                onPress={() => { setCategory(key); emit({ category: key }); }}
                style={[styles.chip, selected && styles.chipSelected]}
              >
                <Ionicons name={CATEGORIES[key].icon} size={14} color={selected ? AppColors.white : AppColors.black} />
                <Text style={[Typography.titleSmall, selected && { color: AppColors.white }]}>{CATEGORIES[key].label}</Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={[Typography.bodySmall, { color: AppColors.grey, marginTop: 6 }]}>
          Counts toward {CATEGORIES[category].bucket === 'needs' ? 'Needs' : 'Wants'}
        </Text>
      </View>

      <View>
        <Text style={styles.label}>Note (optional)</Text>
        <TextInput
          style={[styles.input, { minHeight: 60 }]}
          value={note}
          onChangeText={(v) => { setNote(v); emit({ note: v }); }}
          placeholder="Items, who you were with…"
          placeholderTextColor={AppColors.grey}
          multiline
          accessibilityLabel="Note"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  amountRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  symbol: { fontFamily: Fonts.semiBold, fontSize: 28, color: AppColors.grey },
  amount: { fontFamily: Fonts.bold, fontSize: 44, color: AppColors.black, minWidth: 120, textAlign: 'center' },
  label: { ...Typography.titleMedium, marginBottom: 6 },
  input: {
    ...Typography.bodyLarge, backgroundColor: AppColors.white, borderRadius: 12,
    borderWidth: 0.5, borderColor: AppColors.border, paddingHorizontal: 14, paddingVertical: 12,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 20, backgroundColor: AppColors.white, borderWidth: 0.5, borderColor: AppColors.border,
  },
  chipSelected: { backgroundColor: AppColors.black, borderColor: AppColors.black },
});
