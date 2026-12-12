import { useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppColors } from '@/theme/colors';
import { Fonts, Typography } from '@/theme/typography';
import { dayLabel, isSameDay, monthYearLabel, startOfDay } from '@/core/utils/dates';

const ITEM_WIDTH = 60;
const DAYS_BACK = 365;
const DAYS_AHEAD = 6;

interface Props {
  selectedDate: Date;
  onDateSelected: (d: Date) => void;
}

// Horizontally scrolling day strip with an orange month label, like WeekDatePicker in Flutter.
export function WeekDatePicker({ selectedDate, onDateSelected }: Props) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const dates = useMemo(
    () =>
      Array.from({ length: DAYS_BACK + DAYS_AHEAD + 1 }, (_, i) =>
        new Date(today.getFullYear(), today.getMonth(), today.getDate() - DAYS_BACK + i),
      ),
    [today],
  );
  const [visibleMonth, setVisibleMonth] = useState(selectedDate);

  // Stable callback: FlatList doesn't allow onViewableItemsChanged to change.
  const onViewable = useCallback(({ viewableItems }: { viewableItems: { item: Date | null }[] }) => {
    const mid = viewableItems[Math.floor(viewableItems.length / 2)];
    if (mid?.item) setVisibleMonth(mid.item);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Date }) => {
      const selected = isSameDay(item, selectedDate);
      const isToday = isSameDay(item, today);
      const future = item > today;
      return (
        <Pressable
          disabled={future}
          accessibilityRole="button"
          accessibilityState={{ selected, disabled: future }}
          accessibilityLabel={item.toDateString()}
          onPress={() => onDateSelected(item)}
          style={[styles.day, selected && styles.daySelected]}
        >
          <Text style={[styles.dayLabel, selected ? styles.white : future ? styles.grey : styles.faded]}>
            {dayLabel(item)}
          </Text>
          <Text
            style={[
              Typography.bodyLarge,
              { fontFamily: selected || isToday ? Fonts.extraBold : Fonts.medium },
              selected ? styles.white : future ? styles.grey : null,
            ]}
          >
            {item.getDate()}
          </Text>
        </Pressable>
      );
    },
    [selectedDate, today, onDateSelected],
  );

  return (
    <View>
      <Text style={[Typography.headlineSmall, styles.month]}>{monthYearLabel(visibleMonth)}</Text>
      <FlatList
        horizontal
        data={dates}
        extraData={selectedDate}
        keyExtractor={(d) => d.toDateString()}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, index) => ({ length: ITEM_WIDTH, offset: ITEM_WIDTH * index, index })}
        initialScrollIndex={Math.max(0, DAYS_BACK - 3)}
        onViewableItemsChanged={onViewable}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        contentContainerStyle={{ paddingHorizontal: 14 }}
        style={{ height: 64 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  month: { color: AppColors.orange, paddingLeft: 20 },
  day: { width: ITEM_WIDTH - 4, marginHorizontal: 2, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  daySelected: { backgroundColor: AppColors.orange },
  dayLabel: { fontSize: 11, fontFamily: Fonts.semiBold },
  white: { color: AppColors.white },
  grey: { color: AppColors.grey },
  faded: { color: 'rgba(0,0,0,0.5)' },
});
