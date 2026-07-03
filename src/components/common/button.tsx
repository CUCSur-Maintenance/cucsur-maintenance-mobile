import { clsx } from 'clsx';
import * as Haptics from 'expo-haptics';
import React, { createContext, useContext } from 'react';
import { Text, View, type ViewProps } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
	runOnJS,
	useAnimatedStyle,
	useSharedValue,
	withTiming,
} from 'react-native-reanimated';

// Tipos
type ButtonVariant = 'primary' | 'secondary' | 'alert' | 'danger' | 'success';

interface ButtonProps extends ViewProps {
	children: React.ReactNode;
	/** Estilo adicional para la superficie interior animada del botón. */
	contentClassName?: string;
	className?: string;
	variant?: ButtonVariant;
	disabled?: boolean;
	onPress?: () => void;
}

// Contexto para componentes compuestos
type ButtonContextType = {
	variant: ButtonVariant;
	disabled: boolean;
};
const ButtonContext = createContext<ButtonContextType>({
	variant: 'primary',
	disabled: false,
});

// Colores de fondo por variante (clases de Uniwind para colores de marca)
const VARIANT_BG_CLASS: Record<ButtonVariant, string> = {
	primary: 'bg-primary',
	secondary: 'bg-brutalist-orange',
	alert: 'bg-brutalist-yellow',
	danger: 'bg-red-400',
	success: 'bg-brutalist-teal',
};

// Color de texto por variante
const VARIANT_TEXT_CLASS: Record<ButtonVariant, string> = {
	primary: 'text-white',
	secondary: 'text-white',
	alert: 'text-zinc-950',
	danger: 'text-white',
	success: 'text-foreground',
};

/*
 * Componente Botón.
 *
 * Uso:
 *   <Button variant="primary" onPress={() => {}}>
 *     <Button.Icon>
 *       <Ionicons name="camera" size={20} color="white" />
 *     </Button.Icon>
 *     <Button.Text>Tomar Foto</Button.Text>
 *   </Button>
 *
 * El componente Button es el contenedor que maneja la animación y el estado de habilitado.
 * Button.Text y Button.Icon son componentes hijos que consumen el contexto para adaptar su estilo según la variante y el estado.
 */
function ButtonRoot({
	children,
	contentClassName,
	className,
	onPress,
	variant = 'primary',
	disabled = false,
	...props
}: ButtonProps) {
	const offset = useSharedValue(0);

	const animatedStyle = useAnimatedStyle(() => ({
		transform: [
			{ translateX: offset.get() - 4 },
			{ translateY: offset.get() - 4 },
		],
	}));

	const handlePress = () => {
		if (disabled || !onPress) return;
		onPress();
	};

	const handleHaptic = () => {
		Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
	};

	const tap = Gesture.Tap()
		.enabled(!disabled)
		.runOnJS(false)
		.onBegin(() => {
			offset.set(withTiming(4, { duration: 100 }));
			runOnJS(handleHaptic)();
		})
		.onFinalize(() => {
			offset.set(withTiming(0, { duration: 150 }));
		})
		.onEnd(() => {
			runOnJS(handlePress)();
		});

	return (
		<ButtonContext.Provider value={{ variant, disabled }}>
			<GestureDetector gesture={tap}>
				<Animated.View
					className={clsx(
						'relative',
						disabled && 'opacity-50',
						className,
					)}
					{...props}
				>
					{/* Bloque de sombra */}
					<View className="bg-shadow rounded-xl">
						{/* Superficie animada */}
						<Animated.View
							style={animatedStyle}
							className={clsx(
								'border-foreground flex-row items-center justify-center gap-2 rounded-xl border-2 px-6 py-2',
								(!contentClassName || !/\bbg-/.test(contentClassName)) && VARIANT_BG_CLASS[variant],
								contentClassName,
							)}
						>
							{children}
						</Animated.View>
					</View>
				</Animated.View>
			</GestureDetector>
		</ButtonContext.Provider>
	);
}

// ButtonText ==================================================================
function ButtonText({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	const { variant } = useContext(ButtonContext);

	return (
		<Text
			className={clsx(
				'font-display-bold text-center text-lg',
				VARIANT_TEXT_CLASS[variant],
				className,
			)}
		>
			{children}
		</Text>
	);
}

// ButtonIcon ==================================================================
function ButtonIcon({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<View className={clsx('items-center justify-center', className)}>
			{children}
		</View>
	);
}

// ponytail: Compound component created using Object.assign for clean type inference.
export const Button = Object.assign(ButtonRoot, {
	Text: ButtonText,
	Icon: ButtonIcon,
});
