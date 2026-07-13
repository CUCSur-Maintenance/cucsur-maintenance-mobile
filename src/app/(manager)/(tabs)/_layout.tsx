import { DotBackground } from '@/components/ui/dot-background';
import { CustomTabBar } from '@/components/ui/tabs/custom-tab-bar';
import TopAppBar from '@/components/ui/top-app-bar';
import { Tabs } from 'expo-router';
import { View } from 'react-native';

export default function ManagerTabsLayout() {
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
					name="reports"
					options={{
						title: 'Reportes',
						tabBarIcon: 'document-text' as any,
					}}
				/>

				<Tabs.Screen
					name="departments"
					options={{
						title: 'Departamentos',
						tabBarIcon: 'business' as any,
					}}
				/>

				<Tabs.Screen
					name="staff"
					options={{
						title: 'Personal',
						tabBarIcon: 'people' as any,
					}}
				/>
			</Tabs>
		</View>
	);
}
