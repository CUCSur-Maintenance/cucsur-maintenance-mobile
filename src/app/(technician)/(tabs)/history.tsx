import StyledText from '@/components/common/styled-text';
import { fontSizes } from '@/constants/theme';
import { useStyles } from '@/hooks/use-theme';
import { ScrollView, StyleSheet, View } from 'react-native';
import { EdgeInsets, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TechnicianHistory() {
	const insets = useSafeAreaInsets();
	const styles = useStyles(() => createStyles(insets));

	return (
		<ScrollView contentContainerStyle={styles.screen}>
			{/* Header */}
			<View>
				<StyledText variant="super" style={styles.title}>
					Historial
				</StyledText>
				<StyledText variant="labelBold" style={styles.subtitle} muted>
					Reportes cerrados o cancelados
				</StyledText>
			</View>
		</ScrollView>
	);
}

const createStyles = (insets: EdgeInsets) =>
	StyleSheet.create({
		screen: {
			paddingTop: insets.top + 72,
			paddingBottom: insets.bottom + 20,
			paddingHorizontal: 20,
			gap: 20,
		},
		title: {
			width: '100%',
			textAlign: 'center',
			fontSize: fontSizes.fz5xl.size,
			lineHeight: fontSizes.fz5xl.lineHeight,
		},
		subtitle: {
			width: '100%',
			textAlign: 'center',
		},
	});
