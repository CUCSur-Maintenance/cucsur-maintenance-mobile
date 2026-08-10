import { EmptyState } from '@/components/common/empty-state';
import { PullToRefresh } from '@/components/common/pull-to-refresh';
import StyledText from '@/components/common/styled-text';
import {
	DepartmentDetails,
	DepartmentDetailsSkeleton,
} from '@/components/departments/department-details';
import { useViewDepartment } from '@/hooks/use-departments';
import { useStyles } from '@/hooks/use-theme';
import { useAuthStore } from '@/stores/use-auth-store';
import { createScreenStyles, createSharedStyles } from '@/styles/common';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HeadMyDepartment() {
	// ==========================================
	// styles
	// ==========================================
	const insets = useSafeAreaInsets();
	const screenStyles = useStyles(() => createScreenStyles(insets));
	const sharedStyles = useStyles((c) => createSharedStyles(c));

	// ==========================================
	// fetch
	// ==========================================
	const user = useAuthStore((state) => state.user);
	const departmentId = user?.department?.id;

	const {
		data: department,
		isLoading,
		refetch,
		isRefetching,
	} = useViewDepartment(departmentId ?? '');

	const handleRefresh = async () => {
		await refetch();
	};

	// ====================================================================================
	// RENDER
	// ====================================================================================
	return (
		<PullToRefresh refreshing={isRefetching} onRefresh={handleRefresh}>
			<ScrollView
				contentContainerStyle={screenStyles.screen}
				showsVerticalScrollIndicator={false}
			>
				{/* Header */}
				<View>
					<StyledText variant="superBlack" style={sharedStyles.title}>
						Mi Área
					</StyledText>
					<StyledText
						variant="labelBold"
						style={sharedStyles.subtitle}
						muted
					>
						Administra tu departamento.
					</StyledText>
				</View>

				{/* Content */}
				{isLoading ? (
					<DepartmentDetailsSkeleton />
				) : department ? (
					<DepartmentDetails department={department} />
				) : (
					<EmptyState icon="business" title="Sin área asignada" />
				)}
			</ScrollView>
		</PullToRefresh>
	);
}
