import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Typography } from '@/theme/typography';
import { BackButton } from './BackButton';

export function ScreenHeader({ title }: { title: string }) {
  return (
    <View style={styles.row}>
      <BackButton onPress={() => (router.canGoBack() ? router.back() : router.replace('/home'))} />
      <Text style={[Typography.headlineSmall, styles.title]} accessibilityRole="header">{title}</Text>
      <View style={{ width: 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 8 },
  title: { flex: 1, textAlign: 'center' },
});
