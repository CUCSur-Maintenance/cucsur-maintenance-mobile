import '@/global.css';
import { Link } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Index() {
	const insets = useSafeAreaInsets();

	return (
		<View className="px-4" style={{ paddingTop: insets.top + 16 }}>
			<Link href="/(test)/(tabs)" replace>
				Ir al ejemplo
			</Link>
		</View>
	);
}
