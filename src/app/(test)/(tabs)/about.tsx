import StyledText from '@/components/common/styled-text';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function About() {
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
			<StyledText variant="h1">About</StyledText>

			<Link
				className="text-lg font-bold text-blue-500 underline"
				href="/(test)/notifications"
			>
				Notificaciones
			</Link>

			<Image
				source={require('@/assets/images/emojis/cold_face_3d.png')}
				style={{ width: 200, height: 200 }}
			/>
		</ScrollView>
	);
}
