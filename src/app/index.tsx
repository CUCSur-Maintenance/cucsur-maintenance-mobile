import StyledText from '@/components/common/styled-text';
import '@/global.css';
import { Link } from 'expo-router';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Index() {
	const insets = useSafeAreaInsets();

	return (
		<View
			className="flex-1 items-center justify-center gap-4 bg-zinc-100 px-4 dark:bg-zinc-900"
			style={{ paddingTop: insets.top + 16 }}
		>
			<Link href="/(test)/(tabs)" replace>
				<StyledText variant="h1" uppercase>
					Test
				</StyledText>
			</Link>

			<Link href="/(manager)/(tabs)" replace>
				<StyledText variant="h1" uppercase>
					Manager
				</StyledText>
			</Link>

			<Link href="/(technician)/(tabs)" replace>
				<StyledText variant="h1" uppercase>
					Technician
				</StyledText>
			</Link>

			<Link href="/(member)/(tabs)" replace>
				<StyledText variant="h1" uppercase>
					Member
				</StyledText>
			</Link>

			<Link href="/(head)/(tabs)" replace>
				<StyledText variant="h1" uppercase>
					Head
				</StyledText>
			</Link>
		</View>
	);
}
