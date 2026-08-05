import { cn } from '@/lib/utils';
import { memo } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';
import StyledText from './styled-text';

export interface SectionTitleProps extends ViewProps {
	/** El título principal de la sección */
	title: string;
	/** Subtítulo opcional */
	subtitle?: string;
	/** Clase de Tailwind para el color del indicador vertical. Por defecto 'bg-primary'. */
	indicatorClassName?: string;
	/** Clases de Tailwind adicionales para el texto del título */
	titleClassName?: string;
	/** Clases de Tailwind adicionales para el texto del subtítulo */
	subtitleClassName?: string;
}

/**
 * Componente de título de sección con un indicador vertical, título principal y subtítulo opcional.
 *
 * Uso:
 * <SectionTitle
 *   title="Perfil"
 *   subtitle="Información personal y ajustes"
 *   indicatorClassName="bg-brutalist-cyan"
 *   style={{ marginBottom: 16 }}
 * />
 */
function SectionTitle({
	title,
	subtitle,
	indicatorClassName = 'bg-primary',
	style,
	titleClassName,
	subtitleClassName,
	className,
	...props
}: SectionTitleProps) {
	return (
		<Animated.View
			layout={LinearTransition.springify()}
			style={style}
			className={cn('flex-row items-center gap-2', className)}
			accessibilityRole="header"
			{...props}
		>
			<View
				className={cn('h-8 w-1.5 rounded-full', indicatorClassName)}
			/>

			<View className="flex-1 justify-center">
				<StyledText
					solid
					className={cn(
						'font-display-bold text-lg tracking-wide',
						titleClassName,
					)}
				>
					{title}
				</StyledText>
				{subtitle && (
					<StyledText
						muted
						variant="captionBold"
						className={subtitleClassName}
					>
						{subtitle}
					</StyledText>
				)}
			</View>
		</Animated.View>
	);
}

export default memo(SectionTitle);
