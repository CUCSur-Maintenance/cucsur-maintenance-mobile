import { useHaptics } from '@/hooks/use-haptics';
import { useStyles, useThemeColors } from '@/hooks/use-theme';
import { createSharedStyles } from '@/styles/common';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, ScrollView } from 'react-native';
import StyledText from './styled-text';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export interface FilterChipProps {
	label: string;
	icon?: IoniconName;
	color?: string;
	textColor?: string;
	isSelected: boolean;
	onPress: () => void;
}

export function FilterChip({
	label,
	icon,
	color,
	textColor,
	isSelected,
	onPress,
}: FilterChipProps) {
	const sharedStyles = useStyles((c) => createSharedStyles(c));
	const { colors } = useThemeColors();
	const haptics = useHaptics();

	const backgroundColor = isSelected
		? (color ?? colors.inverseSurfaceContainerHigh)
		: colors.surfaceContainer;
	const foregroundColor = isSelected
		? (textColor ?? colors.inverseOnSurface)
		: colors.onSurface;

	return (
		<Pressable
			onPress={() => {
				onPress();
				haptics.light();
			}}
			className="shadow-brutalist-1"
			style={[
				sharedStyles.tag,
				sharedStyles.filterChip,
				{ backgroundColor },
			]}
		>
			{icon && <Ionicons name={icon} size={14} color={foregroundColor} />}
			<StyledText
				variant="captionSemiBold"
				style={{ color: foregroundColor }}
			>
				{label}
			</StyledText>
		</Pressable>
	);
}

export function FilterChipRow({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) {
	const sharedStyles = useStyles((c) => createSharedStyles(c));

	return (
		<ScrollView
			horizontal
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={sharedStyles.horizontalScrollContent}
		>
			<StyledText
				variant="captionBold"
				muted
				className="mr-1 self-center"
			>
				{label}
			</StyledText>
			{children}
		</ScrollView>
	);
}
