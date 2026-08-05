import Skeleton from '@/components/common/skeleton';
import { spacing, ThemeColors } from '@/constants/theme';
import { useStyles } from '@/hooks/use-theme';
import { formatReportDate } from '@/lib/utils';
import { commonStyles, createSharedStyles } from '@/styles/common';
import {
	Campus,
	FaultType,
	ImpactLevel,
	ReportStatus,
	ReportType,
	ServiceType,
} from '@/types/domain.types';
import {
	CAMPUS_LABELS,
	FAULT_TYPE_CONFIG,
	IMPACT_CONFIG,
	SERVICE_TYPE_CONFIG,
	STATUS_CONFIG,
} from '@/utils/labels';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { Box } from '../common/box';
import StyledText from '../common/styled-text';
import { useRouter } from 'expo-router';

interface ReportCardProps {
	id: string;
	subcategory: string;
	sede: Campus;
	location: string;
	faultType?: FaultType;
	serviceType?: ServiceType;
	impact: ImpactLevel;
	createdAt: string;
	type: ReportType;
	status: ReportStatus;
}

export default function ReportCard({
	id,
	subcategory,
	type,
	sede,
	location,
	faultType,
	serviceType,
	impact,
	createdAt,
	status,
}: ReportCardProps) {
	const styles = useStyles(createStyles);
	const sharedStyles = useStyles(createSharedStyles);

	const router = useRouter();

	function handlePress() {
		router.push(`/reports/${id}`);
	}

	const tagConfig =
		type === ReportType.FAULT
			? faultType
				? FAULT_TYPE_CONFIG[faultType]
				: undefined
			: serviceType
				? SERVICE_TYPE_CONFIG[serviceType]
				: undefined;

	const statusConfig = STATUS_CONFIG[status];
	const impactConfig = IMPACT_CONFIG[impact];

	return (
		<Box
			shadowOffset={0.5}
			borderRadius={12}
			contentStyle={styles.card}
			onPress={handlePress}
		>
			<View style={styles.header}>
				<View style={styles.headerTextContainer}>
					<StyledText variant="labelBold" truncate>
						{subcategory}
					</StyledText>
					<View style={styles.locationContainer}>
						<StyledText variant="caption" muted truncate>
							{CAMPUS_LABELS[sede] ?? sede}
						</StyledText>
						<View style={styles.dot}></View>
						<StyledText variant="caption" muted truncate>
							{location}
						</StyledText>
					</View>
				</View>
				{statusConfig && (
					<View style={styles.statusContainer}>
						<View
							style={[
								styles.statusBadge,
								{
									backgroundColor: statusConfig.color,
								},
							]}
						></View>
						<StyledText variant="captionBold">
							{statusConfig.label}
						</StyledText>
					</View>
				)}
			</View>

			<View style={sharedStyles.divider}></View>

			<View style={commonStyles.rowBetween}>
				{tagConfig && (
					<View
						className="shadow-brutalist-1"
						style={[
							sharedStyles.tag,
							{
								backgroundColor: tagConfig.color,
							},
						]}
					>
						<Ionicons
							name={tagConfig.icon}
							size={14}
							color={tagConfig.textColor}
						/>
						<StyledText
							variant="captionSemiBold"
							style={{
								color: tagConfig.textColor,
							}}
						>
							{tagConfig.label}
						</StyledText>
					</View>
				)}

				{impactConfig && type === ReportType.FAULT && (
					<View
						className="shadow-brutalist-1"
						style={[
							sharedStyles.tag,
							{ backgroundColor: impactConfig.color },
						]}
					>
						<StyledText
							variant="captionSemiBold"
							style={{
								color: impactConfig.textColor,
							}}
						>
							{impactConfig.label}
						</StyledText>
					</View>
				)}
			</View>

			<View style={sharedStyles.divider}></View>

			<View className="flex-row items-center gap-1">
				<StyledText variant="captionBold" uppercase>
					Fecha
				</StyledText>
				<StyledText variant="caption" muted>
					{formatReportDate(createdAt)}
				</StyledText>
			</View>
		</Box>
	);
}

export function ReportCardSkeleton() {
	const styles = useStyles(createStyles);
	const sharedStyles = useStyles(createSharedStyles);

	return (
		<Box shadowOffset={0.5} borderRadius={12} contentStyle={styles.card}>
			<View style={styles.header}>
				<View style={styles.headerTextContainer}>
					<Skeleton width={140} height={18} borderRadius={4} />
					<Skeleton width={120} height={14} borderRadius={4} />
				</View>
				<View style={styles.statusContainer}>
					<Skeleton width={64} height={14} borderRadius={4} />
				</View>
			</View>

			<View style={sharedStyles.divider} />

			<View style={commonStyles.rowBetween}>
				<Skeleton width={80} height={24} borderRadius={6} />
				<Skeleton width={100} height={24} borderRadius={6} />
			</View>

			<View style={sharedStyles.divider} />

			<View className="flex-row items-center gap-1">
				<Skeleton width={120} height={14} borderRadius={4} />
			</View>
		</Box>
	);
}

export function ReportCardListSkeleton({ count = 4 }: { count?: number }) {
	return (
		<View style={{ gap: spacing.sp3 }}>
			{Array.from({ length: count }).map((_, index) => (
				<ReportCardSkeleton key={index} />
			))}
		</View>
	);
}

const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		card: {
			gap: spacing.sp3,
			backgroundColor: colors.surfaceContainerHigh,
		},
		header: {
			flexDirection: 'row',
			alignItems: 'flex-start',
			gap: spacing.sp3,
			justifyContent: 'space-between',
		},
		headerTextContainer: {
			flex: 1,
			flexShrink: 1,
			gap: spacing.sp0_5,
		},
		statusContainer: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: spacing.sp1,
			flexShrink: 0,
		},
		statusBadge: {
			width: spacing.sp2,
			height: spacing.sp2,
			borderRadius: spacing.sp6,
		},
		locationContainer: {
			flexDirection: 'row',
			gap: spacing.sp1,
			alignItems: 'center',
			flexShrink: 1,
		},
		dot: {
			width: spacing.sp1,
			height: spacing.sp1,
			backgroundColor: colors.outlineVariant,
			borderRadius: spacing.sp6,
		},
	});
