import { useState } from 'react';
import { ActivityIndicator, Animated, Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { AppColors } from '@/theme/colors';
import { Fonts } from '@/theme/typography';

// Black pill button with the same bounce-on-press feel as AppButton + Bounce in Flutter.
interface Props {
  text: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'outline' | 'danger';
  style?: ViewStyle;
}

export function AppButton({ text, onPress, disabled, loading, variant = 'primary', style }: Props) {
  const [scale] = useState(() => new Animated.Value(1));
  const to = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40 }).start();
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!inactive }}
      disabled={inactive}
      onPress={onPress}
      onPressIn={() => to(0.96)}
      onPressOut={() => to(1)}
      style={style}
    >
      <Animated.View
        style={[styles.base, styles[variant], inactive && styles.disabled, { transform: [{ scale }] }]}
      >
        {loading ? (
          <ActivityIndicator color={variant === 'outline' ? AppColors.black : AppColors.white} />
        ) : (
          <Text style={[styles.text, variant === 'outline' && { color: AppColors.black }]}>{text}</Text>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { height: 52, borderRadius: 30, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  primary: { backgroundColor: AppColors.black },
  outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: AppColors.black },
  danger: { backgroundColor: AppColors.danger },
  disabled: { opacity: 0.4 },
  text: { color: AppColors.white, fontFamily: Fonts.semiBold, fontSize: 16 },
});
