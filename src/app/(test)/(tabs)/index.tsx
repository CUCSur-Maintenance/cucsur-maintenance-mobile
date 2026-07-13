import { Box } from '@/components/common/box';
import { Button } from '@/components/common/button';
import SectionTitle from '@/components/common/section-title';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import { PasswordInput } from '@/components/forms/password-input';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Index() {
	const insets = useSafeAreaInsets();
	const [textValue, setTextValue] = useState('');
	const [errorValue, setErrorValue] = useState('');
	const [password, setPassword] = useState('');
	const [passwordError, setPasswordError] = useState('');
	const [textareaValue, setTextareaValue] = useState('');

	return (
		<ScrollView
			contentContainerStyle={{
				paddingTop: insets.top + 72,
				paddingBottom: insets.bottom + 100,
				paddingHorizontal: 20,
				gap: 24,
			}}
		>
			<StyledText variant="h1" uppercase className="mb-2 text-center">
				Catálogo de Componentes
			</StyledText>

			{/* ================= SECTION TITLE DEMOS ================= */}
			<View className="gap-2">
				<SectionTitle
					title="1. SectionTitle"
					subtitle="Títulos de sección"
				/>

				<SectionTitle
					title="Título Simple"
					indicatorClassName="bg-brutalist-cyan"
				/>

				<SectionTitle
					title="Título con Subtítulo"
					subtitle="Este es un subtítulo descriptivo secundario"
					indicatorClassName="bg-brutalist-pink"
				/>

				<SectionTitle
					title="Indicador Personalizado"
					subtitle="Usando clase bg-brutalist-orange"
					indicatorClassName="bg-brutalist-orange"
				/>
			</View>

			{/* ================= STYLED TEXT DEMOS ================= */}
			<View className="gap-2">
				<SectionTitle
					title="2. StyledText"
					subtitle="Tipografías y estilos de texto"
					indicatorClassName="bg-brutalist-yellow"
				/>

				<View className="gap-3">
					<StyledText variant="super">
						Variante super (Super 32px)
					</StyledText>
					<StyledText variant="h1">
						Variante h1 (Display Bold 24px)
					</StyledText>
					<StyledText variant="h2">
						Variante h2 (Display Bold 20px)
					</StyledText>
					<StyledText variant="h3">
						Variante h3 (Display SemiBold 18px)
					</StyledText>
					<StyledText variant="body">
						Variante body (Sans 16px)
					</StyledText>
					<StyledText variant="bodySemiBold">
						Variante bodySemiBold (Sans SemiBold 16px)
					</StyledText>
					<StyledText variant="bodyBold">
						Variante bodyBold (Sans Bold 16px)
					</StyledText>
					<StyledText variant="label">
						Variante label (Sans Medium 14px)
					</StyledText>
					<StyledText variant="caption">
						Variante caption (Sans 12px)
					</StyledText>

					<View className="my-2 border-t border-zinc-200" />

					<StyledText variant="body" solid>
						Texto Solid (Color de frente principal)
					</StyledText>
					<StyledText variant="body" muted>
						Texto Muted (Color secundario / atenuado)
					</StyledText>
					<StyledText variant="body" brand>
						Texto Brand
					</StyledText>
					<StyledText variant="body" uppercase>
						Texto Transformado a Mayúsculas
					</StyledText>
				</View>
			</View>

			{/* ================= BOX DEMOS ================= */}
			<View className="gap-4">
				<SectionTitle
					title="3. Box (Tarjetas Brutalistas)"
					subtitle="Contenedores con sombras y animación"
					indicatorClassName="bg-brutalist-teal"
				/>

				<Box>
					<StyledText variant="h3" className="mb-1">
						Box Básico
					</StyledText>
					<StyledText variant="body" muted>
						Contenedor con borde y sombra por defecto.
					</StyledText>
				</Box>

				<Box
					shadowOffset={1}
					withDoubleShadow
					shadowColor="bg-brutalist-pink"
					doubleShadowColor="bg-brutalist-purple"
				>
					<StyledText variant="h3" className="mb-1">
						Box con Doble Sombra (shadowOffset={1})
					</StyledText>
					<StyledText variant="body" muted>
						Perfecto para destacar tarjetas principales sobre el
						fondo.
					</StyledText>
				</Box>

				<Box
					onPress={() => alert('¡Box presionado!')}
					contentClassName="bg-primary"
				>
					<StyledText variant="h3" className="mb-1 text-white">
						Box Presionable Animado
					</StyledText>
					<StyledText variant="body" className="text-white">
						Tiene respuesta táctil y animación de hundimiento al
						presionar.
					</StyledText>
				</Box>

				<Box
					shadowOffset={1}
					borderColor="border-red-500"
					shadowColor="bg-red-500"
					contentClassName="bg-red-50"
				>
					<StyledText variant="h3" className="mb-1 text-red-800">
						Box Totalmente Personalizado
					</StyledText>
					<StyledText variant="body" className="text-red-700">
						Borde rojo, sombra rosa profunda (offset 3) y fondo rojo
						claro.
					</StyledText>
				</Box>
			</View>

			{/* ================= INPUT DEMOS ================= */}
			<View className="gap-2">
				<SectionTitle
					title="4. Input"
					subtitle="Campos de texto compuestos"
					indicatorClassName="bg-primary"
				/>

				<View className="gap-4">
					<Input>
						<Input.Label>Nombre Completo</Input.Label>
						<Input.Container>
							<Input.Field
								placeholder="Juan Pérez"
								value={textValue}
								onChangeText={setTextValue}
							/>
						</Input.Container>
					</Input>

					<Input>
						<Input.Label required>Correo Electrónico</Input.Label>
						<Input.Container>
							<Input.Icon name="mail-outline" />
							<Input.Field
								placeholder="correo@ejemplo.com"
								keyboardType="email-address"
								autoCapitalize="none"
							/>
						</Input.Container>
					</Input>

					<Input hasError={!errorValue}>
						<Input.Label>Campo con Error Dinámico</Input.Label>
						<Input.Container>
							<Input.Field
								placeholder="Escribe algo aquí..."
								value={errorValue}
								onChangeText={(val) => {
									setErrorValue(val);
								}}
							/>
						</Input.Container>
						<Input.Error>
							{errorValue ? undefined : 'Este campo es requerido'}
						</Input.Error>
					</Input>

					{/* Ejemplo de Textarea (Multiline) */}
					<Input>
						<Input.Label>
							Comentarios o Descripción (Textarea)
						</Input.Label>
						<Input.Container>
							<Input.Icon name="chatbubble-ellipses-outline" />
							<Input.Field
								placeholder="Escribe tus comentarios detallados..."
								value={textareaValue}
								onChangeText={setTextareaValue}
								multiline={true}
								numberOfLines={4}
								textAlignVertical="top"
								className="h-32 pt-3" // Añadimos altura e inicio superior
							/>
						</Input.Container>
					</Input>
				</View>
			</View>

			{/* ================= PASSWORD INPUT DEMOS ================= */}
			<View className="gap-2">
				<SectionTitle
					title="5. PasswordInput"
					subtitle="Entrada de contraseña con visibilidad"
					indicatorClassName="bg-brutalist-orange"
				/>

				<View className="gap-4">
					<PasswordInput
						label="Contraseña"
						value={password}
						onChangeText={setPassword}
						icon="lock-closed-outline"
					/>

					<PasswordInput
						label="Contraseña con Error"
						value={passwordError}
						onChangeText={setPasswordError}
						error={
							passwordError.length < 8
								? 'La contraseña debe tener al menos 8 caracteres'
								: undefined
						}
					/>
				</View>
			</View>

			{/* ================= BUTTON DEMOS (EXISTING REFACTOR VERIFICATION) ================= */}
			<View className="gap-2">
				<SectionTitle
					title="6. Button"
					subtitle="Botones y clases personalizadas"
					indicatorClassName="bg-brutalist-pink"
				/>

				<View className="flex-row flex-wrap gap-2">
					<Button
						variant="primary"
						className="self-start"
						onPress={() => {}}
					>
						<Button.Icon>
							<Ionicons name="camera" size={20} color="white" />
						</Button.Icon>
						<Button.Text className="uppercase">
							Tomar Foto (Primary)
						</Button.Text>
					</Button>

					<Button
						variant="secondary"
						className="self-start"
						onPress={() => {}}
					>
						<Button.Text>Secondary</Button.Text>
					</Button>

					<Button
						className="self-start"
						contentClassName="bg-indigo-600"
						onPress={() => {}}
					>
						<Button.Text className="text-white">Custom</Button.Text>
					</Button>
				</View>
			</View>
		</ScrollView>
	);
}
