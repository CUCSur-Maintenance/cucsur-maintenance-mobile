import Avatar from '@/components/common/avatar';
import { EmptyState } from '@/components/common/empty-state';
import { FilterChip, FilterChipGroup } from '@/components/common/filter-chip';
import {
	FilterDrawerBar,
	type ActiveFilterItem,
} from '@/components/common/filter-drawer-bar';
import { Pagination } from '@/components/common/pagination';
import { PullToRefresh } from '@/components/common/pull-to-refresh';
import StatCard from '@/components/common/stat-card';
import StyledText from '@/components/common/styled-text';
import { TabSwitcher } from '@/components/common/tab-switcher';
import { Input } from '@/components/forms/input';
import ReportCard, {
	ReportCardListSkeleton,
} from '@/components/reports/report-card';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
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
import {
	FAULT_TYPE_CONFIG,
	IMPACT_CONFIG,
	STATUS_CONFIG,
} from '@/utils/labels';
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

	function handleImpactFilter(impact: ImpactLevel) {
		setSelectedImpact(selectedImpact === impact ? undefined : impact);
		setPage(1);
	}

	function handleClearFilters() {
		setSearch('');
		setSelectedStatus(undefined);
		setSelectedFaultType(undefined);
		setSelectedServiceType(undefined);
		setSelectedImpact(undefined);
		setPage(1);
	}

	const activeFilters: ActiveFilterItem[] = (
		[
			selectedStatus !== undefined && {
				key: 'status',
				label: STATUS_CONFIG[selectedStatus].label,
				color: STATUS_CONFIG[selectedStatus].color,
				textColor: STATUS_CONFIG[selectedStatus].textColor,
				onRemove: () => handleStatusFilter(selectedStatus),
			},
			selectedFaultType !== undefined && {
				key: 'faultType',
				label: FAULT_TYPE_CONFIG[selectedFaultType].label,
				color: FAULT_TYPE_CONFIG[selectedFaultType].color,
				textColor: FAULT_TYPE_CONFIG[selectedFaultType].textColor,
				onRemove: () => handleFaultTypeFilter(selectedFaultType),
			},
			selectedImpact !== undefined && {
				key: 'impact',
				label: IMPACT_CONFIG[selectedImpact].label,
				color: IMPACT_CONFIG[selectedImpact].color,
				textColor: IMPACT_CONFIG[selectedImpact].textColor,
				onRemove: () => handleImpactFilter(selectedImpact),
			},
		] as (ActiveFilterItem | false)[]
	).filter((item): item is ActiveFilterItem => Boolean(item));

	const hasActiveFilters = Boolean(search || activeFilters.length > 0);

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
		search,
		type: selectedReportType,
		status: selectedStatus ?? 'ASSIGNED,IN_PROGRESS,RESOLVED,APPROVED',
		faultType: selectedFaultType,
		serviceType: selectedServiceType,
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
		<KeyboardAvoidingView style={{ flex: 1 }}>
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
							variant="labelBold"
							muted
						>
							Aquí están tus tareas asignadas.
						</StyledText>
					</View>

					<View style={styles.statsGrid}>
						<View style={styles.statsRow}>
							<StatCard
								label="TOTALES"
								value={stats?.total ?? 0}
								iconName="bar-chart"
								boxClassName="bg-primary"
								className="shadow-sm"
								isLoading={isStatsLoading}
							/>
							<StatCard
								label="ASIGNADOS"
								value={stats?.assigned ?? 0}
								iconName="person-add"
								boxClassName="bg-brutalist-pink"
								className="shadow-sm"
								isLoading={isStatsLoading}
							/>
						</View>
						<View style={styles.statsRow}>
							<StatCard
								label="EN PROGRESO"
								value={stats?.inProgress ?? 0}
								iconName="timer"
								boxClassName="bg-brutalist-purple"
								className="shadow-sm"
								isLoading={isStatsLoading}
							/>
							<StatCard
								label="RESUELTOS"
								value={stats?.resolved ?? 0}
								iconName="checkbox"
								boxClassName="bg-brutalist-green"
								className="shadow-sm"
								isLoading={isStatsLoading}
							/>
						</View>
					</View>

					<TabSwitcher
						value={selectedReportType}
						onValueChange={(type) =>
							handleReportTypeFilter(type as ReportType)
						}
						style={{ alignSelf: 'center' }}
					>
						<TabSwitcher.Tab
							value={ReportType.FAULT}
							label="Fallas"
						/>
						<TabSwitcher.Tab
							value={ReportType.SERVICE_REQUEST}
							label="Servicios"
						/>
					</TabSwitcher>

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

					{/* Compact Filter Bar + BottomSheet */}
					<FilterDrawerBar
						activeFilters={activeFilters}
						hasActiveFilters={hasActiveFilters}
						onClearAll={handleClearFilters}
						sheetTitle="Filtrar reportes"
						totalResults={meta?.total}
					>
						<FilterChipGroup label="Estado:">
							{(Object.keys(STATUS_CONFIG) as ReportStatus[]).map(
								(s) => (
									<FilterChip
										key={s}
										label={STATUS_CONFIG[s].label}
										color={STATUS_CONFIG[s].color}
										textColor={STATUS_CONFIG[s].textColor}
										isSelected={selectedStatus === s}
										onPress={() => handleStatusFilter(s)}
									/>
								),
							)}
						</FilterChipGroup>

						<FilterChipGroup label="Tipo de Falla:">
							{(
								Object.keys(FAULT_TYPE_CONFIG) as FaultType[]
							).map((f) => (
								<FilterChip
									key={f}
									label={FAULT_TYPE_CONFIG[f].label}
									icon={FAULT_TYPE_CONFIG[f].icon}
									color={FAULT_TYPE_CONFIG[f].color}
									textColor={FAULT_TYPE_CONFIG[f].textColor}
									isSelected={selectedFaultType === f}
									onPress={() => handleFaultTypeFilter(f)}
								/>
							))}
						</FilterChipGroup>

						<FilterChipGroup label="Impacto:">
							{(Object.keys(IMPACT_CONFIG) as ImpactLevel[]).map(
								(i) => (
									<FilterChip
										key={i}
										label={IMPACT_CONFIG[i].label}
										color={IMPACT_CONFIG[i].color}
										textColor={IMPACT_CONFIG[i].textColor}
										isSelected={selectedImpact === i}
										onPress={() => handleImpactFilter(i)}
									/>
								),
							)}
						</FilterChipGroup>
					</FilterDrawerBar>

					{/* Reports List */}

					{isReportsLoading ? (
						<ReportCardListSkeleton count={4} />
					) : reports.length === 0 ? (
						<EmptyState
							icon="document-text"
							title={
								hasActiveFilters
									? 'Sin resultados'
									: 'Sin reportes'
							}
							description={
								hasActiveFilters
									? 'Intenta ajustando los filtros o el término de búsqueda.'
									: 'No hay reportes disponibles en este momento.'
							}
						/>
					) : (
						<View style={{ gap: spacing.sp3 }}>
							{reports.map((report) => (
								<ReportCard
									key={report.id}
									id={report.id}
									status={report.status}
									faultType={report.faultType || undefined}
									serviceType={
										report.serviceType || undefined
									}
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
		</KeyboardAvoidingView>
	);
}

const createStyles = (_colors: ThemeColors) =>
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
	});
