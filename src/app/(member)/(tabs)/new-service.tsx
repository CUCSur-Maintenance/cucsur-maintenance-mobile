import { Box } from '@/components/common/box';
import { Button } from '@/components/common/button';
import SectionTitle from '@/components/common/section-title';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import { Select } from '@/components/forms/select';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
import { campusOptions } from '@/constants/campus-options';
import { serviceTypes } from '@/constants/services/service-types';
import { useCreateReport } from '@/hooks/use-reports';
import { CreateServiceSchema } from '@/schemas/reports.zod';
import {
	Campus,
	ReportType,
	ServiceType as ServiceTypeEnum,
} from '@/types/domain.types';
import { SERVICE_TYPE_CONFIG } from '@/utils/labels';
import { Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
	Alert,
	ImageBackground,
	Pressable,
	ScrollView,
	Text,
	useColorScheme,
	View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { z } from 'zod';

type FormValues = z.infer<typeof CreateServiceSchema>;

const LAST_SEDE_KEY = 'last_selected_sede';

export default function NewServiceScreen() {
	const router = useRouter();
	const createReportMutation = useCreateReport();
	const insets = useSafeAreaInsets();

	const {
		control,
		handleSubmit,
		setValue,
		watch,
		reset,
		formState: { errors, isValid },
	} = useForm<FormValues>({
		resolver: zodResolver(CreateServiceSchema),
		mode: 'onChange',
		defaultValues: {
			type: ReportType.SERVICE_REQUEST,
			serviceType: undefined,
			subcategory: '',
			sede: undefined,
			location: '',
			description: '',
		},
	});

	// Cargar sede guardada previamente en SecureStore al montar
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

	const watchedServiceType = watch('serviceType');
	const watchedSubcategory = watch('subcategory');

	const [otherSubcategory, setOtherSubcategory] = useState('');

	const selectedServiceType = serviceTypes.find(
		(serviceType) =>
			serviceType.id === watchedServiceType ||
			serviceType.value === watchedServiceType,
	);

	const colorScheme = useColorScheme();
	const isDark = colorScheme === 'dark';

	const onSubmit = async (values: FormValues) => {
		const finalSubcategory =
			values.subcategory === 'Otros materiales' ||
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
					type: ReportType.SERVICE_REQUEST,
					serviceType: values.serviceType,
					subcategory: finalSubcategory,
					sede: values.sede,
					location: values.location,
					description: values.description || '',
				},
			});

			const currentSede = values.sede;
			reset({
				type: ReportType.SERVICE_REQUEST,
				serviceType: undefined,
				subcategory: '',
				sede: currentSede,
				location: '',
				description: '',
			});
			setOtherSubcategory('');

			Alert.alert(
				'¡Éxito!',
				'Tu solicitud de servicio ha sido enviada correctamente.',
				[
					{
						text: 'OK',
						onPress: () => router.push('/'),
					},
				],
			);
		} catch (error: any) {
			console.error(
				'Error detallado al enviar solicitud de servicio:',
				error?.response?.data || error?.message || error,
			);
			const serverMsg =
				error?.response?.data?.message ||
				(Array.isArray(error?.response?.data?.message)
					? error.response.data.message.join('\n')
					: null) ||
				'Ocurrió un error al enviar la solicitud. Por favor intenta de nuevo.';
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
					source={require('../../../../assets/images/header-new-services.webp')}
					className="h-40 overflow-hidden rounded-3xl"
					imageStyle={{ borderRadius: 24 }}
				>
					<LinearGradient
						colors={['transparent', 'rgba(0, 0, 0, 0.7)']}
						className="flex-1 justify-end p-4"
					>
						<View className="items-center">
							<Text className="font-super text-3xl text-white">
								Nueva Solicitud
							</Text>
							<Text className="font-super text-3xl text-white">
								de Servicio
							</Text>
						</View>
					</LinearGradient>
				</ImageBackground>

				<SectionTitle
					title="¿Qué necesitas?"
					indicatorClassName="bg-brutalist-teal"
				/>

				<View className="card gap-4">
					<View className="flex-row items-center">
						<StyledText variant="labelBold">
							Tipo de servicio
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
						name="serviceType"
						render={({ field: { value, onChange } }) => (
							<View className="gap-2">
								{(() => {
									const entries = Object.entries(
										SERVICE_TYPE_CONFIG,
									) as [
										ServiceTypeEnum,
										(typeof SERVICE_TYPE_CONFIG)[ServiceTypeEnum],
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
														contentClassName="w-full flex-col items-center justify-center gap-1 p-3"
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
					{errors.serviceType && (
						<StyledText className="text-brutalist-red font-sans-bold text-sm">
							{errors.serviceType.message}
						</StyledText>
					)}

					{selectedServiceType && (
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
										{selectedServiceType.subcategories.map(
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
																sub !==
																	'Otros materiales' &&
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

							{(watchedSubcategory === 'Otros materiales' ||
								watchedSubcategory === 'Otro') && (
								<View className="mt-4">
									<Input>
										<Input.Label required>
											Especifique el material / servicio
										</Input.Label>

										<Input.Container>
											<Input.Icon name="create-outline" />

											<Input.Field
												placeholder="Describe qué material o servicio necesitas..."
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
								<Input.Label>Detalles (Opcional)</Input.Label>

								<Input.Container>
									<Input.Icon name="chatbubble-ellipses-outline" />

									<Input.Field
										placeholder="Describe lo que necesitas con mayor detalle..."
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
									Edificio / Área
								</Input.Label>

								<Input.Container>
									<Input.Icon name="location-outline" />

									<Input.Field
										placeholder="Ej. Pasillo norte, planta baja"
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
