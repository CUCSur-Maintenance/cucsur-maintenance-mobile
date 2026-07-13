import { DotBackground } from '@/components/ui/dot-background';
import { CustomTabBar } from '@/components/ui/tabs/custom-tab-bar';
import TopAppBar from '@/components/ui/top-app-bar';
import { Tabs } from 'expo-router';
import { View } from 'react-native';

export default function TechnicianTabsLayout() {
	return (
		<View className="bg-screen flex-1">
			<DotBackground />
			<TopAppBar />

			<Tabs
				tabBar={(props) => <CustomTabBar {...props} />}
				screenOptions={{
					headerShown: false,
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
					name="tasks"
					options={{
						title: 'Tareas',
						tabBarIcon: 'list' as any,
					}}
				/>
				<Tabs.Screen
					name="history"
					options={{
						title: 'Historial',
						tabBarIcon: 'time' as any,
					}}
				/>
			</Tabs>
		</View>
	);
}
