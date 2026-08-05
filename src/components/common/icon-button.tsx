import { Box } from '@/components/common/box';
import StyledText from '@/components/common/styled-text';
import { brand } from '@/constants/theme';
import { useThemeColors } from '@/hooks/use-theme';
import { Ionicons } from '@expo/vector-icons';
import type { ReactNode } from 'react';
import { type StyleProp, type ViewProps, type ViewStyle } from 'react-native';

export type ButtonVariant =
	| 'primary'
	| 'secondary'
	| 'alert'
	| 'danger'
	| 'success'
	| 'outline'
	| 'ghost'
	| 'nothing';

export type IconButtonSize = 'sm' | 'md' | 'lg';

export interface IconButtonProps extends ViewProps {
	icon?: keyof typeof Ionicons.glyphMap;
	label?: string | number;
	children?: ReactNode;
	variant?: ButtonVariant;
	size?: IconButtonSize;
	iconSize?: number;
	color?: string;
	textColor?: string;
	onPress?: () => void;
	disabled?: boolean;
	selected?: boolean;
	pressed?: boolean;
	borderRadius?: number;
	shadowOffset?: 0 | 0.5 | 1 | 2 | 3;
	contentStyle?: StyleProp<ViewStyle>;
}

const ICON_BUTTON_SIZES: Record<IconButtonSize, number> = {
	sm: 40,
	md: 48,
	lg: 56,
};

const VARIANT_BG: Record<ButtonVariant, string> = {
	primary: brand.primary,
	secondary: brand.brutalistOrange,
	alert: brand.brutalistYellow,
	danger: '#f87171',
	success: brand.brutalistTeal,
	outline: 'transparent',
	ghost: 'transparent',
	nothing: 'transparent', // Se calcula dinámicamente con la paleta activa
};

/**
 * IconButton / Square Button Component
 * Soporta icono o texto/etiqueta con estilo brutalista.
 */
export function IconButton({
	icon,
	label,
	children,
	variant = 'primary',
	size = 'md',
	iconSize,
	color,
	textColor,
	onPress,
	disabled = false,
	selected = false,
	pressed = false,
	borderRadius,
	shadowOffset = 1,
	style,
	contentStyle,
	...props
}: IconButtonProps) {
	const { colors } = useThemeColors();
	const resolvedSize = ICON_BUTTON_SIZES[size];
	const effectiveIconSize = iconSize ?? resolvedSize * 0.4;

	// Cambia dinámicamente el fondo según el modo claro/oscuro para la variante 'nothing'
	const backgroundColor =
		variant === 'nothing'
			? colors.surfaceContainerHigh
			: VARIANT_BG[variant];

	const defaultColor =
		variant === 'outline' || variant === 'ghost' || variant === 'nothing'
			? colors.foreground
			: variant === 'alert'
				? '#18181b'
				: 'white';

	const effectiveColor = color ?? textColor ?? defaultColor;

	// Si el botón está presionado o seleccionado, se elimina la sombra (efecto brutalista 'hundido')
	const effectiveShadowOffset = selected || pressed ? 0 : shadowOffset;

	return (
		<Box
			onPress={disabled ? undefined : onPress}
			style={[
				{ width: resolvedSize, height: resolvedSize },
				disabled && { opacity: 0.5 },
				style,
			]}
			contentClassName="items-center justify-center p-0"
			contentStyle={[
				{
					width: resolvedSize,
					height: resolvedSize,
					backgroundColor,
				},
				contentStyle,
			]}
			borderRadius={borderRadius ?? resolvedSize * 0.4}
			shadowOffset={effectiveShadowOffset}
			{...props}
		>
			{icon ? (
				<Ionicons
					name={icon}
					size={effectiveIconSize}
					color={effectiveColor}
				/>
			) : label !== undefined || children !== undefined ? (
				<StyledText
					variant="labelBold"
					style={{ color: effectiveColor }}
				>
					{label !== undefined ? String(label) : children}
				</StyledText>
			) : null}
		</Box>
	);
}
