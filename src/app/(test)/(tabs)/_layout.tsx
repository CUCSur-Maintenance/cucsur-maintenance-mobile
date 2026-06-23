import { DotBackground } from '@/components/ui/dot-background';
import { CustomTabBar } from '@/components/ui/tabs/custom-tab-bar';
import { Tabs } from 'expo-router';
import { View } from 'react-native';

export default function TabsLayout() {
	return (
		<View style={{ flex: 1 }}>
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
					name="about"
					options={{
						title: 'Info',
						tabBarIcon: 'information-circle' as any,
					}}
				/>
			</Tabs>
		</View>
	);
}
