import { DotBackground } from '@/components/ui/dot-background';
import { CustomTabBar } from '@/components/ui/tabs/custom-tab-bar';
import { Tabs } from 'expo-router';
import { View } from 'react-native';

export default function HeadLayout() {
	return (
		<View className="flex-1">
			<DotBackground />
			<Tabs
				tabBar={(props) => <CustomTabBar {...props} />}
				screenOptions={{
					headerShown: true,
					sceneStyle: { backgroundColor: 'transparent' },
				}}
			>
				<Tabs.Screen
					name="index"
					options={{
						title: 'Inicio',
						tabBarIcon: 'home' as any,
					}}
				/>

				<Tabs.Screen
					name="reports"
					options={{
						title: 'Reportes',
						tabBarIcon: 'document-text-outline' as any,
					}}
				/>


			</Tabs>
		</View>
	);
}
