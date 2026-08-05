import { Button } from '@/components/common/button';
import { EmptyState } from '@/components/common/empty-state';
import { FilterChip, FilterChipRow } from '@/components/common/filter-chip';
import { Pagination } from '@/components/common/pagination';
import { PullToRefresh } from '@/components/common/pull-to-refresh';
import StatCard from '@/components/common/stat-card';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import ReportCard, {
	ReportCardListSkeleton,
} from '@/components/reports/report-card';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
import { rounded } from '@/constants/theme';
import { useDebounce } from '@/hooks/use-debounce';
import { useListReports } from '@/hooks/use-reports';
import { useServicesStats } from '@/hooks/use-stats';
import { spacing, useStyles } from '@/hooks/use-theme';
import { createScreenStyles, createSharedStyles } from '@/styles/common';
import {
	Campus,
	ImpactLevel,
	Priority,
	ReportStatus,
	ReportType,
	ServiceType,
} from '@/types/domain.types';
import { ApiManagerReportsStats } from '@/types/stats.types';
import {
	CAMPUS_LABELS,
	IMPACT_CONFIG,
	PRIORITY_LABELS,
	SERVICE_TYPE_CONFIG,
	STATUS_CONFIG,
} from '@/utils/labels';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ManagerServices() {
	// ==========================================
	// styles
	// ==========================================
	const insets = useSafeAreaInsets();
	const screenStyles = useStyles(() => createScreenStyles(insets));
	const sharedStyles = useStyles((c) => createSharedStyles(c));

	// ==========================================
	// fetch set up
	// ==========================================
	const [page, setPage] = useState(1);
	const [search, setSearch] = useState('');
	const debouncedSearch = useDebounce(search, 500);

	const [selectedStatus, setSelectedStatus] = useState<
		ReportStatus | undefined
	>(undefined);
	const [selectedServiceType, setSelectedServiceType] = useState<
		ServiceType | undefined
	>(undefined);
	const [selectedSede, setSelectedSede] = useState<Campus | undefined>(
		undefined,
	);
	const [selectedPriority, setSelectedPriority] = useState<
		Priority | undefined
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

	function handleStatusFilter(status: ReportStatus) {
		setSelectedStatus(selectedStatus === status ? undefined : status);
		setPage(1);
	}

	function handleServiceTypeFilter(serviceType: ServiceType) {
		setSelectedServiceType(
			selectedServiceType === serviceType ? undefined : serviceType,
		);
		setPage(1);
	}

	function handleSedeFilter(sede: Campus) {
		setSelectedSede(selectedSede === sede ? undefined : sede);
		setPage(1);
	}

	function handlePriorityFilter(priority: Priority) {
		setSelectedPriority(
			selectedPriority === priority ? undefined : priority,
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
		setSelectedServiceType(undefined);
		setSelectedSede(undefined);
		setSelectedPriority(undefined);
		setSelectedImpact(undefined);
		setPage(1);
	}

	const hasActiveFilters = Boolean(
		search ||
		selectedStatus !== undefined ||
		selectedServiceType !== undefined ||
		selectedSede !== undefined ||
		selectedPriority !== undefined ||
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
		search: debouncedSearch || undefined,
		type: ReportType.SERVICE_REQUEST,
		status: selectedStatus,
		servicesType: selectedServiceType,
		sede: selectedSede,
		priority: selectedPriority,
		impact: selectedImpact,
	});

	const reports = data?.data ?? [];
	const meta = data?.meta;

	const {
		data: stats,
		isLoading: isStatsLoading,
		refetch: refetchStats,
	} = useServicesStats<ApiManagerReportsStats>();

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
					{/* Header */}
					<View>
						<StyledText
							variant="superBlack"
							style={sharedStyles.title}
						>
							Servicios
						</StyledText>
						<StyledText
							variant="labelBold"
							style={sharedStyles.subtitle}
							muted
						>
							Esto es lo que los usuarios solicitan en el CUCSur.
						</StyledText>
					</View>

					{/* Stats */}
					<ScrollView
						horizontal
						showsHorizontalScrollIndicator={false}
						contentContainerStyle={{
							gap: spacing.sp2,
						}}
						style={{ borderRadius: rounded.rnd3xl }}
					>
						<StatCard
							label="Totales"
							value={stats?.total ?? 0}
							iconName="document-text"
							boxClassName="bg-primary"
							style={{ minWidth: 140 }}
							isLoading={isStatsLoading}
						/>
						<StatCard
							label="En Atención"
							value={stats?.inAttention ?? 0}
							iconName="play-circle"
							boxClassName="bg-brutalist-purple"
							style={{ minWidth: 140 }}
							isLoading={isStatsLoading}
						/>
						<StatCard
							label="Resueltos"
							value={stats?.resolved ?? 0}
							iconName="checkmark-circle"
							boxClassName="bg-brutalist-green"
							style={{ minWidth: 140 }}
							isLoading={isStatsLoading}
						/>
					</ScrollView>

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

					{/* Filter Section */}
					<View style={sharedStyles.filterSection}>
						<FilterChipRow label="Estado:">
							{(Object.keys(STATUS_CONFIG) as ReportStatus[]).map(
								(s) => (
									<FilterChip
										key={s}
										label={STATUS_CONFIG[s].label}
										color={STATUS_CONFIG[s].color}
										isSelected={selectedStatus === s}
										onPress={() => handleStatusFilter(s)}
									/>
								),
							)}
						</FilterChipRow>

						<FilterChipRow label="Tipo:">
							{(
								Object.keys(
									SERVICE_TYPE_CONFIG,
								) as ServiceType[]
							).map((s) => (
								<FilterChip
									key={s}
									label={SERVICE_TYPE_CONFIG[s].label}
									icon={SERVICE_TYPE_CONFIG[s].icon}
									color={SERVICE_TYPE_CONFIG[s].color}
									textColor={SERVICE_TYPE_CONFIG[s].textColor}
									isSelected={selectedServiceType === s}
									onPress={() => handleServiceTypeFilter(s)}
								/>
							))}
						</FilterChipRow>

						<FilterChipRow label="Sede:">
							{(Object.keys(CAMPUS_LABELS) as Campus[]).map(
								(c) => (
									<FilterChip
										key={c}
										label={CAMPUS_LABELS[c]}
										isSelected={selectedSede === c}
										onPress={() => handleSedeFilter(c)}
									/>
								),
							)}
						</FilterChipRow>

						<FilterChipRow label="Prioridad:">
							{(Object.keys(PRIORITY_LABELS) as Priority[]).map(
								(p) => (
									<FilterChip
										key={p}
										label={PRIORITY_LABELS[p]}
										isSelected={selectedPriority === p}
										onPress={() => handlePriorityFilter(p)}
									/>
								),
							)}
						</FilterChipRow>

						<FilterChipRow label="Impacto:">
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
						</FilterChipRow>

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
					</View>

					{/* Reports List */}
					{isReportsLoading ? (
						<ReportCardListSkeleton count={4} />
					) : reports.length === 0 ? (
						<EmptyState
							icon="document-text"
							title={
								hasActiveFilters
									? 'Sin resultados'
									: 'Sin servicios'
							}
							description={
								hasActiveFilters
									? 'Intenta ajustando los filtros o el término de búsqueda.'
									: 'No hay servicios registrados en el sistema.'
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
