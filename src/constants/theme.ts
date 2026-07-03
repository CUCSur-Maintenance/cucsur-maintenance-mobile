/**
 * Sistema de tokens de diseño — fuente única de verdad para el lenguaje visual de la app.
 *
 * Uso:
 *   import { colors, fonts } from '@/constants/theme';
 *   // Luego consúmelos a través de los hooks useThemeColors() / useStyles().
 */

// Colores de acento (independientes del tema) =================================
export const brand = {
	primary: '#3b82f6', // blue-500
	brutalistGreen: '#55db9c', // green-400
	brutalistRed: '#ff6b6b',
	brutalistYellow: '#ffde59',
	brutalistTeal: '#2dd4bf',
	brutalistPurple: '#545AFF',
	brutalistCyan: '#00E0C6',
	brutalistOrange: '#FF9F1C',
	brutalistPink: '#FF6B9D',
} as const;

// Tokens de color semánticos por esquema de color =============================
export const light = {
	background: '#ffffff',
	backgroundSecondary: '#f4f4f5', // zinc-100
	backgroundFocused: '#eff6ff', // blue-50
	headers: '#ffffff',
	foreground: '#000000',
	mutedForeground: '#52525b', // zinc-600
	mutedBorder: '#a1a1aa', // zinc-400
	shadow: '#000000',
	mutedShadow: '#52525b', // zinc-600
	dot: 'rgba(0, 0, 0, 0.35)',
	// alias de conveniencia heredados del archivo original
	icon: '#687076',
	tabIconDefault: '#687076',
	tabIconSelected: '#3b82f6', // brand.primary
	tint: '#3b82f6',
} as const;

export const dark = {
	background: '#18181b', // zinc-900
	backgroundSecondary: '#18181b', // zinc-900
	backgroundFocused: '#27272a', // zinc-800
	headers: '#09090b', // zinc-950
	foreground: '#ffffff',
	mutedForeground: '#d4d4d8', // zinc-300
	mutedBorder: '#71717a', // zinc-500
	shadow: '#d4d4d8', // zinc-300
	mutedShadow: '#52525b', // zinc-600
	dot: 'rgba(255, 255, 255, 0.15)',
	// alias de conveniencia
	icon: '#9BA1A6',
	tabIconDefault: '#9BA1A6',
	tabIconSelected: '#ffffff',
	tint: '#ffffff',
} as const;

/**
 * Forma de los tokens de color semánticos.
 * Tanto light como dark cumplen esta interfaz.
 **/
export interface ThemeColors {
	background: string;
	backgroundSecondary: string;
	backgroundFocused: string;
	headers: string;
	foreground: string;
	mutedForeground: string;
	mutedBorder: string;
	shadow: string;
	mutedShadow: string;
	dot: string;
	icon: string;
	tabIconDefault: string;
	tabIconSelected: string;
	tint: string;
}

export const colors: { light: ThemeColors; dark: ThemeColors } = {
	light,
	dark,
};

// Tokens tipográficos =========================================================
export const fonts = {
	// Familia sans-serif (Inter)
	sans: 'Inter-Regular',
	sansMedium: 'Inter-Medium',
	sansSemibold: 'Inter-SemiBold',
	sansBold: 'Inter-Bold',
	// Familia display (Poppins)
	display: 'Poppins-Regular',
	displayMedium: 'Poppins-Medium',
	displaySemibold: 'Poppins-SemiBold',
	displayBold: 'Poppins-Bold',
} as const;

export type FontKeys = keyof typeof fonts;

// Escala de espaciado y tamaños (padding, margin, gap, etc) ===================
export const spacing = {
	xs: 4,
	sm: 8,
	md: 16,
	lg: 24,
	xl: 32,
	xxl: 48,
} as const;

// Escala de tamaños de fuente — equivalente a la escala de Tailwind ===========
// Cada entrada tiene { size, lineHeight } para usar ambos valores juntos.
export const fontSizes = {
	xs: { size: 12, lineHeight: 16 }, // text-xs
	sm: { size: 14, lineHeight: 20 }, // text-sm
	base: { size: 16, lineHeight: 24 }, // text-base
	lg: { size: 18, lineHeight: 28 }, // text-lg
	xl: { size: 20, lineHeight: 28 }, // text-xl
	'2xl': { size: 24, lineHeight: 32 }, // text-2xl
	'3xl': { size: 30, lineHeight: 36 }, // text-3xl
	'4xl': { size: 36, lineHeight: 40 }, // text-4xl
	'5xl': { size: 48, lineHeight: 48 }, // text-5xl
	'6xl': { size: 60, lineHeight: 60 }, // text-6xl
	'7xl': { size: 72, lineHeight: 72 }, // text-7xl
	'8xl': { size: 96, lineHeight: 96 }, // text-8xl
	'9xl': { size: 128, lineHeight: 128 }, // text-9xl
} as const;

export type FontSizeKey = keyof typeof fontSizes;
