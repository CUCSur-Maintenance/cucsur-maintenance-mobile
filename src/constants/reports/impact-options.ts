export type ImpactOption = {
	label: string;
	value: string;
	colorClass: string;
	dotColorClass: string;
	borderColorClass: string;
	backgroundClass: string;
	description: string;
};

export const impactOptions: ImpactOption[] = [
	{
		label: 'No afecta',
		value: 'NO_AFFECTS',
		colorClass: 'bg-brutalist-teal',
		dotColorClass: 'bg-brutalist-teal',
		borderColorClass: 'border-brutalist-teal',
		backgroundClass: 'bg-white',
		description: 'Problema estético o ruido leve, las actividades continúan normal.',
	},
	{
		label: 'Afecta parcialmente',
		value: 'PARTIALLY_AFFECTS',
		colorClass: 'bg-brutalist-yellow',
		dotColorClass: 'bg-brutalist-yellow',
		borderColorClass: 'border-brutalist-yellow',
		backgroundClass: 'bg-blue-50',
		description: 'Hay alternativas disponibles, pero el trabajo se ve limitado.',
	},
	{
		label: 'Detiene la operación',
		value: 'STOPS_OPERATION',
		colorClass: 'bg-brutalist-red',
		dotColorClass: 'bg-brutalist-red',
		borderColorClass: 'border-brutalist-red',
		backgroundClass: 'bg-white',
		description: 'Las actividades no pueden continuar hasta que se resuelva.',
	},
];