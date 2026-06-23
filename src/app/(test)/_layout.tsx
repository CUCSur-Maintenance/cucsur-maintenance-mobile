import { Stack } from 'expo-router';

export default function StudentLayout() {
	// las pantallas de este layout no mostrarán el header
	// Pantallas que pertenecen a este layout
	//
	// - notifications
	return <Stack screenOptions={{ headerShown: false }} />;
}
