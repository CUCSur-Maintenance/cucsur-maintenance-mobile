import SectionTitle from '@/components/common/section-title';
import StatCard from '@/components/common/stat-card';
import StyledText from '@/components/common/styled-text';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MemberHome() {
	const insets = useSafeAreaInsets();

	return (
		<ScrollView
			contentContainerStyle={{
				paddingTop: insets.top + 72,
				paddingBottom: insets.bottom + 100,
				paddingHorizontal: 20,
				gap: 24,
			}}
		>
			<View>
				<StyledText className="mb-1 text-center" variant="super">
					Hola, Usuario
				</StyledText>
				<StyledText
					className="text-center"
					variant="bodySemiBold"
					muted
				>
					Aquí esta tu resumen.
				</StyledText>
			</View>

			{/* Stats */}
			<View className="gap-2">
				{/* row 1 */}
				<View className="flex-row gap-2">
					<StatCard
						label="Totales"
						value={100}
						iconName="bar-chart"
						boxClassName="bg-primary"
					/>
					<StatCard
						label="En Progreso"
						value={5}
						iconName="time"
						boxClassName="bg-brutalist-purple"
					/>
				</View>
				{/* row 2 */}
				<View className="flex-row gap-2">
					<StatCard
						label="Pendientes"
						value={12}
						iconName="hourglass"
						boxClassName="bg-brutalist-orange"
					/>
					<StatCard
						label="Resueltos"
						value={83}
						iconName="checkmark-done"
						boxClassName="bg-brutalist-green"
					/>
				</View>
			</View>

			<SectionTitle
				title="Mis Reportes"
				subtitle="Aquí verás el estado de tus solicitudes."
				indicatorClassName="bg-brutalist-yellow"
			/>
		</ScrollView>
	);
}
