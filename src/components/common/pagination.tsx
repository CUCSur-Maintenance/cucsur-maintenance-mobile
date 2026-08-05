import { IconButton } from '@/components/common/icon-button';
import StyledText from '@/components/common/styled-text';
import { useThemeColors } from '@/hooks/use-theme';
import { useMemo } from 'react';
import { View } from 'react-native';

interface PaginationProps {
	page: number;
	lastPage: number;
	hasNextPage: boolean;
	hasPreviousPage: boolean;
	isPending?: boolean;
	onPageChange: (page: number) => void;
}

export function Pagination({
	page,
	lastPage,
	hasNextPage,
	hasPreviousPage,
	isPending = false,
	onPageChange,
}: PaginationProps) {
	const { colors } = useThemeColors();
	const visiblePages = useMemo(() => {
		const delta = 1;
		const range: (number | '...')[] = [];

		for (
			let i = Math.max(2, page - delta);
			i <= Math.min(lastPage - 1, page + delta);
			i++
		) {
			range.push(i);
		}

		if (page - delta > 2) range.unshift('...');
		if (page + delta < lastPage - 1) range.push('...');

		range.unshift(1);
		if (lastPage > 1) range.push(lastPage);

		return range;
	}, [page, lastPage]);

	return (
		<View className="my-6 flex-row flex-wrap items-center justify-end gap-2">
			{hasPreviousPage && (
				<IconButton
					icon="chevron-back"
					size="sm"
					variant="primary"
					onPress={() => onPageChange(page - 1)}
				/>
			)}

			{visiblePages.map((p, index) =>
				p === '...' ? (
					<StyledText key={`e-${index}`} variant="labelBold" muted>
						…
					</StyledText>
				) : (
					<IconButton
						key={p}
						label={p}
						size="sm"
						variant="danger"
						contentStyle={{
							backgroundColor:
								p === page
									? colors.onSurfaceVariant
									: colors.surfaceContainer,
						}}
						textColor={
							p === page
								? colors.inverseOnSurface
								: colors.onSurface
						}
						selected={p === page}
						disabled={isPending}
						onPress={() => onPageChange(p as number)}
					/>
				),
			)}

			{lastPage !== page && (
				<IconButton
					icon="chevron-forward"
					size="sm"
					variant="primary"
					onPress={() => onPageChange(page + 1)}
				/>
			)}
		</View>
	);
}
