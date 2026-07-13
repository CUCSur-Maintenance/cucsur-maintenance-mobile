import { Box } from '@/components/common/box';
import { Button } from '@/components/common/button';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import { Select, SelectOption } from '@/components/forms/select';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
import { campusOptions } from '@/constants/campus-options';
import { serviceTypes } from '@/constants/services/service-types';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
	ImageBackground,
	Pressable,
	ScrollView,
	Text,
	View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NewServiceScreen() {
	const insets = useSafeAreaInsets();
	const [selectedServiceTypeId, setSelectedServiceTypeId] = useState<
		string | null
	>(null);

	const [selectedSubcategory, setSelectedSubcategory] = useState('');
	const [otherSubcategory, setOtherSubcategory] = useState('');

	const selectedServiceType = serviceTypes.find(
		(serviceType) => serviceType.id === selectedServiceTypeId,
	);

	const [textareaValue, setTextareaValue] = useState('');
	const [locationValue, setLocationValue] = useState('');

	const [selectedCampus, setSelectedCampus] = useState<SelectOption | null>(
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
					source={require('../../../../assets/images/header-new-services.webp')}
					className="h-40 overflow-hidden rounded-3xl"
					imageStyle={{ borderRadius: 24 }}
				>
					<LinearGradient
						colors={['transparent', 'rgba(0, 0, 0, 0.7)']}
						className="flex-1 justify-end p-4"
					>
						<View className="items-center">
							<Text className="font-display-bold text-3xl text-white">
								Nueva Solicitud
							</Text>
							<Text className="font-display-bold text-3xl text-white">
								de Servicio
							</Text>
						</View>
					</LinearGradient>
				</ImageBackground>

				<View className="flex flex-col gap-3">
					<Box>
						<View className="mb-5 flex-row items-center">
							<StyledText variant="h2">
								Tipo de servicio
							</StyledText>

							<StyledText variant="h2" className="text-red-500">
								*
							</StyledText>
						</View>

						<View className="flex-row flex-wrap justify-between gap-y-4">
							{serviceTypes.map((serviceType) => {
								const isSelected =
									selectedServiceTypeId === serviceType.id;

								return (
									<Button
										key={serviceType.id}
										variant="secondary"
										className="h-28 w-[48%]"
										contentClassName={`h-full w-full flex-col items-center justify-center gap-3 ${
											isSelected
												? 'bg-brutalist-teal'
												: 'bg-white'
										}`}
										onPress={() => {
											setSelectedServiceTypeId(
												serviceType.id,
											);
											setSelectedSubcategory('');
											setOtherSubcategory('');
										}}
									>
										<Button.Icon>
											<Ionicons
												name={serviceType.icon}
												size={32}
												color="black"
											/>
										</Button.Icon>

										<Button.Text className="text-center text-base text-black">
											{serviceType.label}
										</Button.Text>
									</Button>
								);
							})}
						</View>

						{selectedServiceType && (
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
									{selectedServiceType.subcategories.map(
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

								{selectedSubcategory === 'Otros materiales' && (
									<View className="mt-4">
										<Input>
											<Input.Label required>
												Especifique el material
											</Input.Label>

											<Input.Container>
												<Input.Icon name="create-outline" />

												<Input.Field
													placeholder="Describe qué material necesitas..."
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
									placeholder="Describe lo que necesitas con mayor detalle."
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
									placeholder="(Ej. Pasillo norte, planta baja)"
									value={locationValue}
									onChangeText={setLocationValue}
								/>
							</Input.Container>
						</Input>
					</Box>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
