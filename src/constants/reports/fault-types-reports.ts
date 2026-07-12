import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

export type FaultType = {
	id: string;
	label: string;
	value: string;
	icon: IoniconName;
	subcategories: string[];
};

export const faultTypes: FaultType[] = [
	{
		id: 'electrical',
		label: 'Eléctrica',
		value: 'ELECTRICAL',
		icon: 'flash-outline',
		subcategories: [
			'Apagón parcial',
			'Corto circuito',
			'Contacto dañado',
			'Lámpara quemada',
			'Otro',
		],
	},
	{
		id: 'plumbing',
		label: 'Plomería',
		value: 'PLUMBING',
		icon: 'water-outline',
		subcategories: [
			'Fuga de agua',
			'Drenaje tapado',
			'Llave rota',
			'Baño sin agua',
			'Otro',
		],
	},
	{
		id: 'hvac',
		label: 'Climatización',
		value: 'HVAC',
		icon: 'snow-outline',
		subcategories: [
			'No enfría',
			'Hace ruido',
			'No enciende',
			'Fuga de refrigerante',
			'Otro',
		],
	},
	{
		id: 'computer',
		label: 'Cómputo',
		value: 'COMPUTER',
		icon: 'desktop-outline',
		subcategories: [
			'Equipo no enciende',
			'Monitor dañado',
			'Teclado/mouse roto',
			'Red sin conexión',
			'Otro',
		],
	},
	{
		id: 'furniture',
		label: 'Mobiliario',
		value: 'FURNITURE',
		icon: 'cube-outline',
		subcategories: [
			'Silla rota',
			'Mesa dañada',
			'Puerta/ventana',
			'Cancelería',
			'Otro',
		],
	},
];