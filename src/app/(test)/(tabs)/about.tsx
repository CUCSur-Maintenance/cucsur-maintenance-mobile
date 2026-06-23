import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { Image } from 'expo-image';

export default function About() {
	return (
		<View className="flex-1 p-4">
			<Text>About</Text>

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
		</View>
	);
}
