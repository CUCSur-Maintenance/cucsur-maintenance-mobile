import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export type ServiceType = {
	id: string;
	label: string;
	value: string;
	icon: IoniconName;
	subcategories: string[];
};

export const serviceTypes: ServiceType[] = [
	{
		id: 'water',
		label: 'Agua',
		value: 'WATER',
		icon: 'water-outline',
		subcategories: ['Garrafón vacío'],
	},
	{
		id: 'cleaning',
		label: 'Limpieza',
		value: 'CLEANING',
		icon: 'trash-outline',
		subcategories: [
			'Limpieza de área',
			'Recolección de basura',
			'Limpieza de baños',
		],
	},
	{
		id: 'material',
		label: 'Materiales',
		value: 'MATERIAL',
		icon: 'cube-outline',
		subcategories: [
			'Papel',
			'Plumas / lápices',
			'Folders',
			'Otros materiales',
		],
	},
	{
		id: 'furniture',
		label: 'Mobiliario',
		value: 'FURNITURE',
		icon: 'bed-outline',
		subcategories: [
			'Sillas',
			'Mesas',
			'Pizarrón',
			'Proyector',
		],
	},
];