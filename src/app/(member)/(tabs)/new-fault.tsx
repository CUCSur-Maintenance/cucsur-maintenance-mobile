import { Box } from '@/components/common/box';
import { Button } from '@/components/common/button';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import { Select, type SelectOption } from '@/components/forms/select';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
import { campusOptions } from '@/constants/campus-options';
import { faultTypes } from '@/constants/reports/fault-types-reports';
import {
	impactOptions,
	type ImpactOption,
} from '@/constants/reports/impact-options';
import { useEvidenceImages } from '@/hooks/use-evidence-images';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
	Image,
	ImageBackground,
	Pressable,
	ScrollView,
	Text,
	View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NewFaultScreen() {
	const insets = useSafeAreaInsets();
	const [selectedFaultTypeId, setSelectedFaultTypeId] = useState<
		string | null
	>(null);
	const [selectedSubcategory, setSelectedSubcategory] = useState('');
	const [otherSubcategory, setOtherSubcategory] = useState('');

	const selectedFaultType = faultTypes.find(
		(faultType) => faultType.id === selectedFaultTypeId,
	);
	const [textareaValue, setTextareaValue] = useState('');
	const [locationValue, setLocationValue] = useState('');

	const [selectedCampus, setSelectedCampus] = useState<SelectOption | null>(
		null,
	);
	const { evidenceImages, pickEvidenceImages, removeEvidenceImage } =
		useEvidenceImages(2);
	const [selectedImpact, setSelectedImpact] = useState<ImpactOption | null>(
		null,
	);

	return (
		<KeyboardAvoidingView>
			<ScrollView
				className="flex-1"
				contentContainerStyle={{
					paddingTop: insets.top + 72,
					paddingBottom: insets.bottom + 100,
					flexGrow: 1,
					paddingHorizontal: 20,
					gap: 20,
				}}
				showsVerticalScrollIndicator={false}
			>
				<ImageBackground
					source={require('../../../../assets/images/header-new-fault.webp')}
					className="h-40 overflow-hidden rounded-3xl"
					imageStyle={{ borderRadius: 24 }}
				>
					<LinearGradient
						colors={['transparent', 'rgba(0, 0, 0, 0.7)']}
						className="flex-1 justify-end p-4"
					>
						<View className="items-center">
							<Text className="font-display-bold text-3xl text-white">
								Reportar una Falla
							</Text>
						</View>
					</LinearGradient>
				</ImageBackground>

				<View className="flex flex-col gap-3">
					<Box>
						<View className="mb-5 flex-row items-center">
							<StyledText variant="h2">Tipo de falla</StyledText>

							<StyledText variant="h2" className="text-red-500">
								*
							</StyledText>
						</View>
						<View className="flex-row flex-wrap justify-between gap-y-4">
							{faultTypes.map((faultType) => {
								const isSelected =
									selectedFaultTypeId === faultType.id;

								return (
									<Button
										key={faultType.id}
										variant="secondary"
										className="h-28 w-[48%]"
										contentClassName={`h-full w-full flex-col items-center justify-center gap-3 ${
											isSelected
												? 'bg-brutalist-yellow'
												: 'bg-white'
										}`}
										onPress={() => {
											setSelectedFaultTypeId(
												faultType.id,
											);
											setSelectedSubcategory('');
											setOtherSubcategory('');
										}}
									>
										<Button.Icon>
											<Ionicons
												name={faultType.icon}
												size={32}
												color="black"
											/>
										</Button.Icon>

										<Button.Text className="text-center text-sm text-black uppercase">
											{faultType.label}
										</Button.Text>
									</Button>
								);
							})}
						</View>

						{selectedFaultType && (
							<View className="mt-6">
								<View className="mb-3 flex-row items-center">
									<StyledText variant="h3">
										Subcategoría
									</StyledText>

									<StyledText
										variant="h3"
										className="text-red-500"
									>
										*
									</StyledText>
								</View>

								<View className="gap-3">
									{selectedFaultType.subcategories.map(
										(subcategory) => {
											const isSelected =
												selectedSubcategory ===
												subcategory;

											return (
												<Pressable
													key={subcategory}
													className="flex-row items-center gap-3"
													onPress={() => {
														setSelectedSubcategory(
															subcategory,
														);

														if (
															subcategory !==
															'Otro'
														) {
															setOtherSubcategory(
																'',
															);
														}
													}}
												>
													<Ionicons
														name={
															isSelected
																? 'radio-button-on'
																: 'radio-button-off'
														}
														size={22}
														color={
															isSelected
																? '#3b82f6'
																: 'black'
														}
													/>

													<StyledText
														variant="body"
														className={
															isSelected
																? 'font-sans-bold'
																: ''
														}
													>
														{subcategory}
													</StyledText>
												</Pressable>
											);
										},
									)}
								</View>

								{selectedSubcategory === 'Otro' && (
									<View className="mt-4">
										<Input>
											<Input.Label required>
												Especifique la falla
											</Input.Label>

											<Input.Container>
												<Input.Icon name="create-outline" />

												<Input.Field
													placeholder="Describe brevemente el tipo de falla..."
													value={otherSubcategory}
													onChangeText={
														setOtherSubcategory
													}
												/>
											</Input.Container>
										</Input>
									</View>
								)}
							</View>
						)}
					</Box>
				</View>
				<View className="gap-4">
					<Box>
						<Input>
							<View className="mb-5 flex-row items-center">
								<StyledText variant="h2">Detalles</StyledText>

								<StyledText
									variant="h2"
									className="text-red-500"
								>
									*
								</StyledText>
							</View>

							<Input.Container>
								<Input.Icon name="chatbubble-ellipses-outline" />

								<Input.Field
									placeholder="Describe el problema..."
									value={textareaValue}
									onChangeText={setTextareaValue}
									multiline
									numberOfLines={4}
									textAlignVertical="top"
									className="h-32 pt-3"
								/>
							</Input.Container>
						</Input>
					</Box>
				</View>

				<View className="gap-4">
					<Box className="z-50">
						<View className="mb-4">
							<StyledText variant="h2">Ubicación</StyledText>
						</View>

						<Select
							label="Sede"
							required
							placeholder="Selecciona una sede..."
							value={selectedCampus}
							options={campusOptions}
							onChange={setSelectedCampus}
						/>
						<Input>
							<Input.Label required>Edificio / Aula</Input.Label>

							<Input.Container>
								<Input.Icon name="location-outline" />

								<Input.Field
									placeholder="Ej. Edificio C, Aula 4"
									value={locationValue}
									onChangeText={setLocationValue}
								/>
							</Input.Container>
						</Input>
					</Box>
				</View>

				<View className="gap-4">
					<Box>
						<View className="mb-6">
							<StyledText variant="h2">
								Evidencia (Opcional)
							</StyledText>
						</View>

						<StyledText variant="body" muted className="mb-4">
							Adjunta hasta 2 fotos del problema.
						</StyledText>

						<Pressable
							onPress={pickEvidenceImages}
							disabled={evidenceImages.length >= 2}
							className={`items-center justify-center rounded-2xl border-2 border-dashed px-4 py-12 ${
								evidenceImages.length >= 2
									? 'border-zinc-300 bg-zinc-100'
									: 'border-foreground bg-white'
							}`}
						>
							<Ionicons
								name="camera-outline"
								size={36}
								color={
									evidenceImages.length >= 2
										? '#9ca3af'
										: '#52525b'
								}
							/>

							<StyledText
								variant="bodyBold"
								className="mt-3 text-center"
							>
								{evidenceImages.length >= 2
									? 'Límite alcanzado'
									: 'Agregar fotos'}
							</StyledText>

							<StyledText
								variant="caption"
								muted
								className="mt-1"
							>
								máx. 2
							</StyledText>
						</Pressable>

						{evidenceImages.length > 0 && (
							<View className="mt-4 flex-row gap-3">
								{evidenceImages.map((imageUri) => (
									<View
										key={imageUri}
										className="border-foreground relative h-28 w-28 overflow-hidden rounded-2xl border-2 bg-white"
									>
										<Image
											source={{ uri: imageUri }}
											className="h-full w-full"
											resizeMode="cover"
										/>

										<Pressable
											onPress={() =>
												removeEvidenceImage(imageUri)
											}
											className="absolute top-1 right-1 rounded-full bg-black/70 p-1"
										>
											<Ionicons
												name="close"
												size={16}
												color="white"
											/>
										</Pressable>
									</View>
								))}
							</View>
						)}
					</Box>
				</View>
				<View className="gap-4">
					<Box>
						<View className="mb-5">
							<View className="mb-6 flex-row items-center">
								<StyledText variant="h2">Impacto</StyledText>

								<StyledText
									variant="h2"
									className="text-red-500"
								>
									*
								</StyledText>
							</View>

							<StyledText variant="body" muted>
								¿Esta falla impide las actividades normales?
							</StyledText>
						</View>

						<View className="gap-3">
							{impactOptions.map((impact) => {
								const isSelected =
									selectedImpact?.value === impact.value;

								return (
									<Pressable
										key={impact.value}
										onPress={() =>
											setSelectedImpact(impact)
										}
										className="bg-shadow rounded-2xl"
									>
										<View
											className={`border-foreground -translate-x-0.5 -translate-y-0.5 flex-row items-center rounded-2xl border-2 px-4 py-4 ${
												isSelected
													? `${impact.borderColorClass} ${impact.backgroundClass}`
													: 'bg-white'
											}`}
										>
											<View
												className={`mr-4 h-4 w-4 rounded-full ${impact.dotColorClass}`}
											/>

											<View className="flex-1">
												<StyledText variant="bodyBold">
													{impact.label}
												</StyledText>

												<StyledText
													variant="caption"
													muted
													className="mt-1"
												>
													{impact.description}
												</StyledText>
											</View>

											{isSelected && (
												<View
													className={`ml-3 h-7 w-7 items-center justify-center rounded-full ${impact.colorClass}`}
												>
													<Ionicons
														name="checkmark"
														size={18}
														color="white"
													/>
												</View>
											)}
										</View>
									</Pressable>
								);
							})}
						</View>
					</Box>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
