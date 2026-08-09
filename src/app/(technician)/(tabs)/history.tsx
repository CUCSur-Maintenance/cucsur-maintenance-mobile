import { Button } from '@/components/common/button';
import { EmptyState } from '@/components/common/empty-state';
import { FilterChip } from '@/components/common/filter-chip';
import { Pagination } from '@/components/common/pagination';
import { PullToRefresh } from '@/components/common/pull-to-refresh';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import ReportCard, {
	ReportCardListSkeleton,
} from '@/components/reports/report-card';
import { fontSizes } from '@/constants/theme';
import { useListReports } from '@/hooks/use-reports';
import { spacing, useStyles } from '@/hooks/use-theme';
import {
	FaultType,
	ImpactLevel,
	ReportStatus,
	ReportType,
	ServiceType,
} from '@/types/domain.types';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { EdgeInsets, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TechnicianHistory() {
	// ==========================================
	// styles
	// ==========================================
	const insets = useSafeAreaInsets();
	const styles = useStyles(() => createStyles(insets));

	// ==========================================
	// fetch set up
	// ==========================================
	const [search, setSearch] = useState('');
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

	function handleSearch(text: string) {
		setSearch(text);
		setPage(1);
	}
	function handleReportTypeFilter(type: ReportType) {
		if (type === selectedReportType) return;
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
	// FETCH
	// ==========================================

	const {
		data,
		isLoading: isReportsLoading,
		refetch: refetchReports,
		isRefetching: isReportsRefetching,
	} = useListReports({
		page,
		status: 'CLOSED,CANCELLED',
	});

	const reports = data?.data ?? [];
	const meta = data?.meta;

	const handleRefresh = async () => {
		await refetchReports();
	};

	// ==========================================
	// RENDER
	// ==========================================

	return (
		<PullToRefresh
			refreshing={isReportsRefetching}
			onRefresh={handleRefresh}
		>
			<ScrollView
				contentContainerStyle={styles.screen}
				showsVerticalScrollIndicator={false}
			>
				{/* Header */}
				<View>
					<StyledText variant="super" style={styles.title}>
						Historial
					</StyledText>

					<StyledText
						variant="labelBold"
						style={styles.subtitle}
						muted
					>
						Reportes cerrados o cancelados
					</StyledText>
				</View>

				<View style={styles.reportTypeFilters}>
					<FilterChip
						label="FALLAS"
						color="#3B82F6"
						isSelected={selectedReportType === ReportType.FAULT}
						onPress={() => handleReportTypeFilter(ReportType.FAULT)}
					/>

					<FilterChip
						label="SERVICIOS"
						color="#3B82F6"
						isSelected={
							selectedReportType === ReportType.SERVICE_REQUEST
						}
						onPress={() =>
							handleReportTypeFilter(ReportType.SERVICE_REQUEST)
						}
					/>
				</View>

				{/* search section */}
				<Input>
					<Input.Container>
						<Input.Icon name="search-outline" />
						<Input.Field
							placeholder="Buscar..."
							value={search}
							onChangeText={handleSearch}
							returnKeyType="search"
						/>
					</Input.Container>
				</Input>

				{hasActiveFilters && (
					<View
						style={{
							paddingInline: spacing.sp4,
							paddingTop: spacing.sp4,
						}}
					>
						<Button
							className="self-start"
							onPress={handleClearFilters}
						>
							<Button.Icon>
								<Ionicons
									name="remove-circle"
									size={14}
									color="white"
								/>
							</Button.Icon>
							<Button.Text>Limpiar</Button.Text>
						</Button>
					</View>
				)}

				{/* Lista de reportes */}
				{isReportsLoading ? (
					<ReportCardListSkeleton count={4} />
				) : reports.length === 0 ? (
					<EmptyState
						icon="document-text"
						title="Sin historial"
						description="No tienes reportes cerrados o cancelados."
					/>
				) : (
					<View style={styles.list}>
						{reports.map((report) => (
							<ReportCard
								key={report.id}
								id={report.id}
								status={report.status}
								faultType={report.faultType || undefined}
								serviceType={report.serviceType || undefined}
								impact={report.impact}
								location={report.location}
								subcategory={report.subcategory}
								createdAt={report.createdAt}
								sede={report.sede}
								type={report.type}
							/>
						))}
					</View>
				)}

				{/* Paginación */}
				{meta && meta.lastPage > 1 && (
					<Pagination
						page={page}
						lastPage={meta.lastPage}
						hasNextPage={meta.hasNextPage}
						hasPreviousPage={meta.hasPreviousPage}
						isPending={isReportsLoading}
						onPageChange={setPage}
					/>
				)}
			</ScrollView>
		</PullToRefresh>
	);
}

const createStyles = (insets: EdgeInsets) =>
	StyleSheet.create({
		screen: {
			paddingTop: insets.top + 72,
			paddingBottom: insets.bottom + 20,
			paddingHorizontal: 20,
			gap: 20,
		},

		title: {
			width: '100%',
			textAlign: 'center',
			fontSize: fontSizes.fz5xl.size,
			lineHeight: fontSizes.fz5xl.lineHeight,
		},

		subtitle: {
			width: '100%',
			textAlign: 'center',
		},

		list: {
			gap: spacing.sp3,
		},

		reportTypeFilters: {
			flexDirection: 'row',
			justifyContent: 'center',
			alignItems: 'center',
			gap: spacing.sp2,
			marginTop: spacing.sp4,
		},
	});
