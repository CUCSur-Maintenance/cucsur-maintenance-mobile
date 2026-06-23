import { Text, View } from 'react-native';
import { Button } from '@/components/common/button';
import { Ionicons } from '@expo/vector-icons';

export default function Index() {
	return (
		<View className="flex-1 gap-4 p-4">
			<Text className="font-super text-3xl text-zinc-800">Hola</Text>

			<Text className="font-sans-medium text-base text-zinc-800">
				Pantalla de inicio.
			</Text>

			<Button
				variant="primary"
				className="self-start" // mueve el botón a la izquierda
				onPress={() => {}}
			>
				<Button.Icon>
					<Ionicons name="camera" size={20} color="white" />
				</Button.Icon>
				{/*uppercase convierte el texto a mayusculas*/}
				<Button.Text className="uppercase">Tomar Foto</Button.Text>
			</Button>

			<Button
				variant="secondary"
				className="self-start" // mueve el botón a la izquierda
				onPress={() => {}}
			>
				<Button.Icon>
					<Ionicons name="camera" size={20} color="white" />
				</Button.Icon>
				{/*uppercase convierte el texto a mayusculas*/}
				<Button.Text className="uppercase">Tomar Foto</Button.Text>
			</Button>

			<Button
				variant="danger"
				className="self-start" // mueve el botón a la izquierda
				onPress={() => {}}
			>
				<Button.Icon>
					<Ionicons name="camera" size={20} color="white" />
				</Button.Icon>
				{/*uppercase convierte el texto a mayusculas*/}
				<Button.Text className="uppercase">Tomar Foto</Button.Text>
			</Button>
		</View>
	);
}
