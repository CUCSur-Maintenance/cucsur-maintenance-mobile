import { DotBackground } from '@/components/ui/dot-background';
import { ScrollView, Text, View } from 'react-native';

export default function MemberHome() {
	return (
		<View className="flex-1">
			<ScrollView className="border border-red-500" contentContainerClassName='border border-red-500 flex-1'>
				

				<View className="flex-1 items-center justify-center p-5">
					<Text className="font-super text-3xl text-zinc-800">
						Hola, Usuario.
					</Text>
				</View>
			</ScrollView>
		</View>
	);
}
