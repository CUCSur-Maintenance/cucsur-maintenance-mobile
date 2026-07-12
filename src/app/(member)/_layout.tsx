import { DotBackground } from '@/components/ui/dot-background';
import { CustomTabBar } from '@/components/ui/tabs/custom-tab-bar';
import { Tabs } from 'expo-router';
import { View } from 'react-native';

export default function MemberLayout() {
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
					name="create-report"
					options={{
						title: 'CREAR REPORTE',
						tabBarIcon: 'add-circle-outline' as any,
					}}
				/>

				<Tabs.Screen
					name="index"
					options={{
						title: 'INICIO',
						tabBarIcon: 'home' as any,
					}}
				/>
				<Tabs.Screen
					name="create-request"
					options={{
						title: 'Crear Servicio',
						tabBarIcon: 'add-circle-outline' as any,
					}}
				/>
			</Tabs>
		</View>
	);
}
