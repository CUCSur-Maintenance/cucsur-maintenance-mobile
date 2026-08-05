import { Box } from '@/components/common/box';
import { Button } from '@/components/common/button';
import SectionTitle from '@/components/common/section-title';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import { Select } from '@/components/forms/select';
import BottomSheet from '@/components/ui/bottom-sheets';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
import { campusOptions } from '@/constants/campus-options';
import { faultTypes } from '@/constants/reports/fault-types-reports';
import { impactOptions } from '@/constants/reports/impact-options';
import { useEvidenceImages } from '@/hooks/use-evidence-images';
import { useCreateReport } from '@/hooks/use-reports';
import { CreateFaultSchema } from '@/schemas/reports.zod';
import {
	Campus,
	FaultType as FaultTypeEnum,
	ImpactLevel,
	ReportType,
} from '@/types/domain.types';
import { FAULT_TYPE_CONFIG } from '@/utils/labels';
import { Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
	Alert,
	Image,
	ImageBackground,
	Pressable,
	ScrollView,
	Text,
	useColorScheme,
	View,
} from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { z } from 'zod';

type FormValues = z.infer<typeof CreateFaultSchema>;

import * as SecureStore from 'expo-secure-store';
import { useEffect } from 'react';

const LAST_SEDE_KEY = 'last_selected_sede';

export default function NewFaultScreen() {
	const router = useRouter();
	const createReportMutation = useCreateReport();
	const insets = useSafeAreaInsets();
	const [isImageSheetOpen, setIsImageSheetOpen] = useState(false);

	const defaultImpactOption =
		impactOptions.find((opt) => opt.value === ImpactLevel.LOW) ||
		impactOptions[0];

	const {
		control,
		handleSubmit,
		setValue,
		watch,
		reset,
		formState: { errors, isValid, touchedFields },
	} = useForm<FormValues>({
		resolver: zodResolver(CreateFaultSchema),
		mode: 'onChange',
		defaultValues: {
			type: ReportType.FAULT,
			faultType: undefined,
			subcategory: '',
			sede: undefined,
			location: '',
			description: '',
			evidenceUrls: [],
			impact: ImpactLevel.LOW,
		},
	});

	useEffect(() => {
		async function loadSavedSede() {
			try {
				const savedSede = await SecureStore.getItemAsync(LAST_SEDE_KEY);
				if (
					savedSede &&
					campusOptions.some((opt) => opt.value === savedSede)
				) {
					setValue('sede', savedSede as Campus, {
						shouldValidate: true,
					});
				}
			} catch (e) {
				console.warn('Error loading saved sede:', e);
			}
		}
		loadSavedSede();
	}, [setValue]);

	const watchedFaultType = watch('faultType');
	const watchedSubcategory = watch('subcategory');
	const watchedSede = watch('sede');
	const watchedImpact = watch('impact');

	const [otherSubcategory, setOtherSubcategory] = useState('');

	const selectedFaultType = faultTypes.find(
		(faultType) =>
			faultType.id === watchedFaultType ||
			faultType.value === watchedFaultType,
	);

	const selectedCampus =
		campusOptions.find((opt) => opt.value === watchedSede) || null;

	const {
		evidenceImages,
		isProcessing,
		pickFromGallery,
		takePhoto,
		removeEvidenceImage,
		clearEvidenceImages,
	} = useEvidenceImages(2);

	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	const onSubmit = async (values: FormValues) => {
		const finalSubcategory =
			values.subcategory === 'Otro'
				? otherSubcategory
				: values.subcategory;

		if (!finalSubcategory.trim()) {
			Alert.alert(
				'Campo requerido',
				'Por favor especifica la subcategoría.',
			);
			return;
		}

		try {
			await createReportMutation.mutateAsync({
				data: {
					type: ReportType.FAULT,
					faultType: values.faultType,
					subcategory: finalSubcategory,
					sede: values.sede,
					location: values.location,
					description: values.description,
					impact: values.impact,
				},
				evidenceUris: evidenceImages,
			});

			// Mantener la sede seleccionada en el reset
			const currentSede = values.sede;
			reset({
				type: ReportType.FAULT,
				faultType: undefined,
				subcategory: '',
				sede: currentSede,
				location: '',
				description: '',
				evidenceUrls: [],
				impact: ImpactLevel.LOW,
			});
			setOtherSubcategory('');
			clearEvidenceImages();

			Alert.alert(
				'¡Éxito!',
				'Tu reporte ha sido enviado correctamente.',
				[
					{
						text: 'OK',
						onPress: () => router.push('/'),
					},
				],
			);
		} catch (error: any) {
			console.error(
				'Error detallado al enviar reporte:',
				error?.response?.data || error?.message || error,
			);
			const serverMsg =
				error?.response?.data?.message ||
				(Array.isArray(error?.response?.data?.message)
					? error.response.data.message.join('\n')
					: null) ||
				'Ocurrió un error al enviar el reporte. Por favor intenta de nuevo.';
			Alert.alert('Error', String(serverMsg));
		}
	};

	return (
		<KeyboardAvoidingView>
			<ScrollView
				className="flex-1"
				contentContainerStyle={{
					paddingTop: insets.top + 72,
					paddingBottom: insets.bottom + 32,
					flexGrow: 1,
					paddingHorizontal: 20,
					gap: 20,
				}}
				showsVerticalScrollIndicator={false}
			>
				<ImageBackground
					source={require('@/assets/images/header-new-fault.webp')}
					className="h-40 overflow-hidden rounded-3xl"
					imageStyle={{ borderRadius: 24 }}
				>
					<LinearGradient
						colors={['transparent', 'rgba(0, 0, 0, 0.7)']}
						className="flex-1 justify-end p-4"
					>
						<View className="items-center">
							<Text className="font-super text-3xl text-white">
								Reportar una Falla
							</Text>
						</View>
					</LinearGradient>
				</ImageBackground>

				<SectionTitle
					title="¿Qué pasó?"
					indicatorClassName="bg-brutalist-purple"
				/>

				<View className="card gap-4">
					<View className="flex-row items-center">
						<StyledText variant="labelBold">
							Tipo de falla
						</StyledText>
						<StyledText
							variant="labelBold"
							className="text-red-400"
						>
							*
						</StyledText>
					</View>

					<Controller
						control={control}
						name="faultType"
						render={({ field: { value, onChange } }) => (
							<View className="gap-2">
								{(() => {
									const entries = Object.entries(
										FAULT_TYPE_CONFIG,
									) as [
										FaultTypeEnum,
										(typeof FAULT_TYPE_CONFIG)[FaultTypeEnum],
									][];
									const rows: (typeof entries)[] = [];
									for (
										let i = 0;
										i < entries.length;
										i += 2
									) {
										rows.push(entries.slice(i, i + 2));
									}

									return rows.map((row, rowIndex) => (
										<View
											key={rowIndex}
											className="flex-row gap-2"
										>
											{row.map(([typeKey, config]) => {
												const isSelected =
													value === typeKey;

												return (
													<Box
														borderRadius={12}
														shadowOffset={0.5}
														key={typeKey}
														className="flex-1"
														contentClassName="w-full bg-surface-container-high flex-col items-center justify-center gap-1 p-3"
														contentStyle={{
															...(isSelected && {
																backgroundColor:
																	config.color,
															}),
														}}
														onPress={() => {
															onChange(typeKey);
															setValue(
																'subcategory',
																'',
																{
																	shouldValidate: false,
																	shouldTouch: false,
																},
															);
															setOtherSubcategory(
																'',
															);
														}}
													>
														<Ionicons
															name={config.icon}
															size={24}
															color={
																isSelected
																	? config.textColor
																	: isDark
																		? '#FFFFFF'
																		: '#18181b'
															}
														/>

														<StyledText
															variant="captionBold"
															style={{
																color: isSelected
																	? config.textColor
																	: isDark
																		? '#FFFFFF'
																		: '#18181b',
															}}
														>
															{config.label}
														</StyledText>
													</Box>
												);
											})}
											{row.length === 1 && (
												<View className="flex-1" />
											)}
										</View>
									));
								})()}
							</View>
						)}
					/>
					{errors.faultType && (
						<StyledText className="text-brutalist-red font-sans-bold text-sm">
							{errors.faultType.message}
						</StyledText>
					)}

					{selectedFaultType && (
						<View>
							<View className="mb-2 flex-row items-center">
								<StyledText variant="labelBold">
									Subcategoría
								</StyledText>
								<StyledText
									variant="labelBold"
									className="text-red-400"
								>
									*
								</StyledText>
							</View>

							<Controller
								control={control}
								name="subcategory"
								render={({ field: { value, onChange } }) => (
									<View className="gap-3">
										{selectedFaultType.subcategories.map(
											(sub) => {
												const isSelected =
													value === sub;

												return (
													<Pressable
														key={sub}
														className="flex-row items-center gap-3"
														onPress={() => {
															onChange(sub);
															if (
																sub !== 'Otro'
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
																	: isDark
																		? '#FFFFFF'
																		: '#18181b'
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
															{sub}
														</StyledText>
													</Pressable>
												);
											},
										)}
									</View>
								)}
							/>
							{errors.subcategory && (
								<StyledText className="text-brutalist-red font-sans-bold mt-1 text-sm">
									{errors.subcategory.message}
								</StyledText>
							)}

							{watchedSubcategory === 'Otro' && (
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

					<Controller
						control={control}
						name="description"
						render={({
							field: { value, onChange, onBlur },
							fieldState: { error },
						}) => (
							<Input hasError={!!error}>
								<Input.Label required>Detalles</Input.Label>

								<Input.Container>
									<Input.Icon name="chatbubble-ellipses-outline" />

									<Input.Field
										placeholder="Describe el problema..."
										value={value}
										onChangeText={onChange}
										onBlur={onBlur}
										multiline
										numberOfLines={4}
										textAlignVertical="top"
										className="h-32 pt-3"
									/>
								</Input.Container>

								{error && (
									<Input.Error>{error.message}</Input.Error>
								)}
							</Input>
						)}
					/>
				</View>

				<SectionTitle
					title="¿Dónde?"
					indicatorClassName="bg-brutalist-cyan"
				/>

				<View className="card z-50">
					<Controller
						control={control}
						name="sede"
						render={({
							field: { value, onChange },
							fieldState: { error },
						}) => (
							<Select
								label="Sede"
								required
								placeholder="Selecciona una sede..."
								value={
									campusOptions.find(
										(opt) => opt.value === value,
									) || null
								}
								options={campusOptions}
								onChange={(opt) => {
									const val = opt ? opt.value : undefined;
									onChange(val);
									if (val) {
										SecureStore.setItemAsync(
											LAST_SEDE_KEY,
											val,
										).catch((e) =>
											console.warn(
												'Error saving last_selected_sede:',
												e,
											),
										);
									}
								}}
								error={error?.message}
							/>
						)}
					/>

					<Controller
						control={control}
						name="location"
						render={({
							field: { value, onChange, onBlur },
							fieldState: { error },
						}) => (
							<Input hasError={!!error}>
								<Input.Label required>
									Edificio / Aula
								</Input.Label>

								<Input.Container>
									<Input.Icon name="location-outline" />

									<Input.Field
										placeholder="EJ. Edificio C, Aula 4"
										value={value}
										onChangeText={onChange}
										onBlur={onBlur}
									/>
								</Input.Container>

								{error && (
									<Input.Error>{error.message}</Input.Error>
								)}
							</Input>
						)}
					/>
				</View>

				<SectionTitle
					title="Evidencia (Opcional)"
					subtitle="Adjunta hasta 2 fotos del problema."
					indicatorClassName="bg-brutalist-orange"
				/>

				<View className="card">
					<Pressable
						onPress={() => setIsImageSheetOpen(true)}
						disabled={evidenceImages.length >= 2 || isProcessing}
						className={`border-outline bg-surface-container items-center justify-center rounded-2xl border-2 px-4 py-12 ${
							evidenceImages.length >= 2
								? 'border-solid'
								: 'border-dashed'
						}`}
					>
						<Ionicons
							name="camera-outline"
							size={36}
							color={isDark ? 'white' : 'black'}
						/>

						<StyledText
							variant="bodyBold"
							className="mt-3 text-center"
						>
							{isProcessing
								? 'Procesando foto...'
								: evidenceImages.length >= 2
									? 'Límite alcanzado'
									: 'Agregar fotos'}
						</StyledText>

						<StyledText variant="caption" muted className="mt-1">
							máx. 2
						</StyledText>
					</Pressable>

					<BottomSheet
						isOpen={isImageSheetOpen}
						onClose={() => setIsImageSheetOpen(false)}
						title="Seleccionar Evidencia"
					>
						<View className="gap-3 py-2">
							<Button
								variant="primary"
								onPress={() => {
									setIsImageSheetOpen(false);
									takePhoto();
								}}
							>
								<Button.Icon>
									<Ionicons
										name="camera-outline"
										size={22}
										color="white"
									/>
								</Button.Icon>
								<Button.Text className="uppercase">
									Tomar foto
								</Button.Text>
							</Button>

							<Button
								variant="nothing"
								onPress={() => {
									setIsImageSheetOpen(false);
									pickFromGallery();
								}}
							>
								<Button.Icon>
									<Ionicons
										name="images-outline"
										size={22}
										color="white"
									/>
								</Button.Icon>
								<Button.Text className="uppercase">
									Elegir de galería
								</Button.Text>
							</Button>
						</View>
					</BottomSheet>

					{evidenceImages.length > 0 && (
						<View className="mt-4 flex-row gap-3">
							{evidenceImages.map((imageUri) => (
								<View
									key={imageUri}
									className="border-outline relative h-28 w-28 overflow-hidden rounded-2xl border-2 bg-white"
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
				</View>

				<SectionTitle
					title="Consideró que..."
					subtitle="¿Esta falla impide las actividades normales?"
					indicatorClassName="bg-brutalist-pink"
				/>

				<Animated.View
					layout={LinearTransition.springify()}
					className="card gap-2"
				>
					<View className="flex-row items-center">
						<StyledText variant="labelBold">Impacto</StyledText>
						<StyledText variant="h2" className="text-red-500">
							*
						</StyledText>
					</View>

					<Controller
						control={control}
						name="impact"
						render={({ field: { value, onChange } }) => (
							<View className="gap-3">
								{impactOptions.map((impact) => {
									const isSelected = value === impact.value;

									return (
										<Pressable
											key={impact.value}
											onPress={() =>
												onChange(impact.value)
											}
											className="bg-shadow rounded-2xl"
										>
											<View
												className={`border-outline bg-surface-container -translate-x-0.5 -translate-y-0.5 flex-row items-center rounded-2xl border-2 px-4 py-4 ${
													isSelected
														? `${impact.borderColorClass}`
														: ''
												}`}
											>
												<View
													className={`mr-4 h-4 w-4 rounded-full ${impact.dotColorClass}`}
												/>

												<View className="flex-1">
													<StyledText variant="labelBold">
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
						)}
					/>
					{errors.impact && (
						<StyledText className="text-brutalist-red font-sans-bold text-sm">
							{errors.impact.message}
						</StyledText>
					)}
				</Animated.View>

				<View className="mt-4 mb-8 items-end">
					<Button
						variant="primary"
						onPress={handleSubmit(onSubmit)}
						disabled={!isValid || createReportMutation.isPending}
					>
						{createReportMutation.isPending ? (
							<Button.Spinner />
						) : (
							<>
								<Button.Icon>
									<Ionicons
										name="send-outline"
										size={22}
										color="white"
									/>
								</Button.Icon>
								<Button.Text className="uppercase">
									Enviar y Finalizar
								</Button.Text>
							</>
						)}
					</Button>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
