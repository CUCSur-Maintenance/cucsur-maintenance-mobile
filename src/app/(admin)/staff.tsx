import { DotBackground } from '@/components/ui/dot-background';
import { Text, View } from 'react-native';

export default function Staff() {
	return (
		<View className="flex-1 items-center justify-center gap-2">
			<DotBackground />
			<Text className="font-super text-3xl text-zinc-800">hi</Text>
		</View>
	);
}
