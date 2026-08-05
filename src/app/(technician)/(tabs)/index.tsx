import Avatar from '@/components/common/avatar';
import { PullToRefresh } from '@/components/common/pull-to-refresh';
import StyledText from '@/components/common/styled-text';
import { useListReports } from '@/hooks/use-reports';
import { useFaultsStats } from '@/hooks/use-stats';
import { spacing, ThemeColors, useStyles } from '@/hooks/use-theme';
import { useAuthStore } from '@/stores/use-auth-store';
import { createScreenStyles, createSharedStyles } from '@/styles/common';
import {
	FaultType,
	ImpactLevel,
	ReportStatus,
	ReportType,
	ServiceType,
} from '@/types/domain.types';
import { ApiTechnicianReportsStats } from '@/types/stats.types';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TechnicianHome() {
	const user = useAuthStore((state) => state.user);

	// ==========================================
	// styles
	// ==========================================
	const insets = useSafeAreaInsets();
	const screenStyles = useStyles(() => createScreenStyles(insets));
	const sharedStyles = useStyles((c) => createSharedStyles(c));
	const styles = useStyles((c) => createStyles(c));

	// ==========================================
	// fetch set up
	// ==========================================
	const [page, setPage] = useState(1);
	const [selectedReportType, setSelectedReportType] = useState<ReportType>(
		ReportType.FAULT,
	);
	const [selectedStatus, setSelectedStatus] = useState<
		ReportStatus | undefined
	>(undefined);
	const [selectedFaultType, setSelectedFaultType] = useState<
		FaultType | undefined
	>(undefined);
	const [selectedServiceType, setSelectedServiceType] = useState<
		ServiceType | undefined
	>(undefined);
	const [selectedImpact, setSelectedImpact] = useState<
		ImpactLevel | undefined
	>(undefined);

	// ==========================================
	// handlers
	// ==========================================
	function handleReportTypeFilter(type: ReportType) {
		if (type === selectedReportType) return;
		setSelectedReportType(type);
		setSelectedFaultType(undefined);
		setSelectedServiceType(undefined);
		setSelectedImpact(undefined);
		setPage(1);
	}

	function handleStatusFilter(status: ReportStatus) {
		setSelectedStatus(selectedStatus === status ? undefined : status);
		setPage(1);
	}

	function handleFaultTypeFilter(faultType: FaultType) {
		setSelectedFaultType(
			selectedFaultType === faultType ? undefined : faultType,
		);
		setPage(1);
	}

	function handleServiceTypeFilter(serviceType: ServiceType) {
		setSelectedServiceType(
			selectedServiceType === serviceType ? undefined : serviceType,
		);
		setPage(1);
	}

	function handleImpactFilter(impact: ImpactLevel) {
		setSelectedImpact(selectedImpact === impact ? undefined : impact);
		setPage(1);
	}

	function handleClearFilters() {
		setSelectedStatus(undefined);
		setSelectedFaultType(undefined);
		setSelectedServiceType(undefined);
		setSelectedImpact(undefined);
		setPage(1);
	}

	const hasActiveFilters = Boolean(
		selectedStatus !== undefined ||
		selectedFaultType !== undefined ||
		selectedServiceType !== undefined ||
		selectedImpact !== undefined,
	);

	// ==========================================
	// fetch
	// ==========================================
	const {
		data,
		isLoading: isReportsLoading,
		refetch: refetchReports,
		isRefetching: isReportsRefetching,
	} = useListReports({
		page,
		type: selectedReportType,
		status: selectedStatus ?? 'ASSIGNED,IN_PROGRESS,RESOLVED',
		faultType: selectedFaultType,
		servicesType: selectedServiceType,
		impact: selectedImpact,
	});

	const reports = data?.data ?? [];
	const meta = data?.meta;

	const {
		data: stats,
		isLoading: isStatsLoading,
		refetch: refetchStats,
	} = useFaultsStats<ApiTechnicianReportsStats>();

	const handleRefresh = async () => {
		await Promise.all([refetchReports(), refetchStats()]);
	};

	// ====================================================================================
	// RENDER
	// ====================================================================================
	return (
		<PullToRefresh
			refreshing={isReportsRefetching}
			onRefresh={handleRefresh}
		>
			<ScrollView
				contentContainerStyle={screenStyles.screen}
				showsVerticalScrollIndicator={false}
			>
				{/* header */}
				<View>
					<View style={styles.avatarContainer}>
						<Avatar
							config={user?.avatar}
							size={100}
							shadowOffset={2}
						/>
					</View>
					<StyledText style={styles.greeting} variant="super">
						Hola, {user?.name.split(' ')[0] || 'Usuario'}
					</StyledText>
					<StyledText
						style={sharedStyles.subtitle}
						variant="bodySemiBold"
						muted
					>
						Aquí están tus tareas asignadas.
					</StyledText>
				</View>

				{/* stats total assigned inProgress resolved, just like on the web */}
			</ScrollView>
		</PullToRefresh>
	);
}

const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		avatarContainer: {
			alignItems: 'center',
			paddingVertical: spacing.sp4,
		},
		greeting: {
			marginBottom: spacing.sp1,
			textAlign: 'center',
		},
		statsGrid: {
			gap: spacing.sp2,
		},
		statsRow: {
			flexDirection: 'row',
			gap: spacing.sp2,
		},
		list: {
			gap: spacing.sp3,
		},
		clearButtonContainer: {
			paddingInline: spacing.sp4,
			paddingTop: spacing.sp4,
		},
	});
