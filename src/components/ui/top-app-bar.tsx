import { Button } from '@/components/common/button';
import StyledText from '@/components/common/styled-text';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useNavigation, usePathname, useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, View, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, {
	FadeIn,
	FadeOut,
	LinearTransition,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TopAppBar() {
	const router = useRouter();
	const navigation = useNavigation();
	const pathname = usePathname();
	const insets = useSafeAreaInsets();
	const [menuVisible, setMenuVisible] = useState(false);
	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	const surfaceColor = isDark ? '#18181b' : '#ffffff';
	const pressedColor = isDark ? '#222222' : '#E7E7E7';
	const onSurfaceColor = isDark ? '#ffffff' : '#000000';

	// Determinar qué elementos mostrar según la ruta
	const isTabScreen = [
		'/',
		'/new-fault',
		'/new-service',
		'/reports',
		'/departments',
		'/staff',
		'/users',
		'/my-department',
		'/new-report',
		'/tasks',
		'/history',
		'/about',
	].includes(pathname);
	const showBack = !isTabScreen;
	const showNotifications = pathname !== '/notifications';

	return (
		<View
			className="flex-row items-center justify-between"
			style={{
				position: 'absolute',
				top: insets.top + 4,
				left: 20,
				right: 20,
				zIndex: 50,
			}}
		>
			{/* Botón de atrás (a la izquierda) */}
			<View className="h-12 w-12">
				{showBack && (
					<Animated.View
						entering={FadeIn.duration(200)}
						exiting={FadeOut.duration(200)}
					>
						<Pressable
							onPress={() => {
								Haptics.impactAsync(
									Haptics.ImpactFeedbackStyle.Light,
								);
								router.back();
							}}
							className="size-12 items-center justify-center rounded-full shadow-sm"
							style={({ pressed }) => [
								{
									backgroundColor: pressed
										? pressedColor
										: surfaceColor,
								},
							]}
						>
							<Ionicons
								name="arrow-back"
								size={28}
								color={onSurfaceColor}
							/>
						</Pressable>
					</Animated.View>
				)}
			</View>

			{/* Contenedor de acciones (a la derecha) */}
			<View className="flex-row items-center gap-1.5">
				<View className="relative">
					<Animated.View
						layout={LinearTransition.duration(200)}
						className="flex-row overflow-hidden rounded-full bg-white shadow-sm dark:bg-zinc-900"
					>
						{showNotifications && (
							<Animated.View
								entering={FadeIn.duration(200)}
								exiting={FadeOut.duration(200)}
								layout={LinearTransition.duration(200)}
							>
								<Pressable
									onPress={() => {
										Haptics.impactAsync(
											Haptics.ImpactFeedbackStyle.Light,
										);
										router.push('/notifications');
									}}
									className="size-12 items-center justify-center rounded-full"
									style={({ pressed }) => [
										{
											backgroundColor: pressed
												? pressedColor
												: surfaceColor,
										},
									]}
								>
									<Ionicons
										name="notifications-outline"
										size={28}
										color={onSurfaceColor}
									/>
								</Pressable>
							</Animated.View>
						)}

						<Animated.View layout={LinearTransition.duration(200)}>
							<Pressable
								onPress={() => {
									Haptics.impactAsync(
										Haptics.ImpactFeedbackStyle.Light,
									);
									setMenuVisible(true);
								}}
								className="size-12 items-center justify-center rounded-full"
								style={({ pressed }) => [
									{
										backgroundColor: pressed
											? pressedColor
											: surfaceColor,
									},
								]}
							>
								<Ionicons
									name="ellipsis-horizontal"
									size={28}
									color={onSurfaceColor}
								/>
							</Pressable>
						</Animated.View>
					</Animated.View>
				</View>

				{/* dropdown menu */}
				{menuVisible && (
					<Modal
						transparent
						visible={menuVisible}
						animationType="none"
						onRequestClose={() => setMenuVisible(false)}
					>
						<GestureHandlerRootView style={{ flex: 1 }}>
							<Pressable
								className="flex-1"
								onPress={() => {
									Haptics.impactAsync(
										Haptics.ImpactFeedbackStyle.Light,
									);
									setMenuVisible(false);
								}}
							>
								<View
									style={{
										position: 'absolute',
										top: insets.top + 16,
										right: 20,
									}}
								>
									<Animated.View
										entering={FadeIn.duration(150)}
										exiting={FadeOut.duration(150)}
										className="gap-4 rounded-3xl bg-white p-4 shadow-lg dark:bg-zinc-900"
									>
										{/* my profile */}
										<Pressable
											onPress={() => {
												Haptics.impactAsync(
													Haptics.ImpactFeedbackStyle
														.Light,
												);
												setMenuVisible(false);
												router.push('/my-profile');
											}}
											className="flex-row items-center gap-3 py-1"
											style={({ pressed }) => [
												{
													opacity: pressed ? 0.6 : 1,
												},
											]}
										>
											<Ionicons
												name="person-circle-outline"
												size={24}
												color={onSurfaceColor}
											/>
											<StyledText variant="bodySemiBold">
												Mi perfil
											</StyledText>
										</Pressable>

										{/* divider */}
										<View className="h-px bg-zinc-300 dark:bg-zinc-700" />

										{/* logout button */}
										<Button
											onPress={() => {
												Haptics.impactAsync(
													Haptics.ImpactFeedbackStyle
														.Light,
												);
												(navigation as any).reset({
													index: 0,
													routes: [{ name: 'index' }],
												});
												setMenuVisible(false);
											}}
											variant="danger"
										>
											<Button.Text className="text-sm uppercase">
												Cerrar Sesión
											</Button.Text>
										</Button>
									</Animated.View>
								</View>
							</Pressable>
						</GestureHandlerRootView>
					</Modal>
				)}
			</View>
		</View>
	);
}
