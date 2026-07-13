import StyledText from '@/components/common/styled-text';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TechnicianHome() {
	const insets = useSafeAreaInsets();

	return (
		<ScrollView
			contentContainerStyle={{
				paddingTop: insets.top + 72,
				paddingBottom: insets.bottom + 100,
				paddingHorizontal: 20,
				gap: 24,
			}}
		>
			<View>
				<StyledText variant="h1">Panel de Tecnico</StyledText>
				<StyledText variant="bodySemiBold" muted>
					Bienvenido al panel del técnico
				</StyledText>
			</View>
		</ScrollView>
	);
}
