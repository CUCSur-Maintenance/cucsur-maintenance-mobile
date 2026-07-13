import { Box } from '@/components/common/box';
import StyledText from '@/components/common/styled-text';
import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

export interface StatCardProps {
	label: string;
	value: string | number;
	iconName: keyof typeof Ionicons.glyphMap;
	boxClassName?: string;
}

export default function StatCard({
	label,
	value,
	iconName,
	boxClassName = 'bg-primary',
}: StatCardProps) {
	return (
		<View className="flex-1 gap-2 rounded-3xl bg-white p-4 shadow-sm dark:bg-zinc-900">
			<StyledText variant="bodyMedium" muted uppercase>
				{label}
			</StyledText>
			<View className="self-start">
				<Box
					contentClassName={`${boxClassName} p-2.5`}
					shadowOffset={0.5}
					borderRadius={16}
				>
					<Ionicons name={iconName} size={24} color="white" />
				</Box>
			</View>
			<StyledText className="font-display-bold text-4xl">
				{value}
			</StyledText>
		</View>
	);
}
