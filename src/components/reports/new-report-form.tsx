import { Box } from '@/components/common/box';
import { Button } from '@/components/common/button';
import SectionTitle from '@/components/common/section-title';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import { Select } from '@/components/forms/select';
import BottomSheet from '@/components/ui/bottom-sheets';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
import { campusOptions } from '@/constants/campus-options';
import { impactOptions } from '@/constants/reports/impact-options';
import { EvidencePreviewModal } from '@/components/reports/evidence-preview';
import {
	FAULT_SUBCATEGORIES,
	SERVICE_SUBCATEGORIES,
} from '@/constants/subcategories';
import {
	brand,
	fontSizes,
	rounded,
	spacing,
	ThemeColors,
} from '@/constants/theme';
import { useEvidenceImages } from '@/hooks/use-evidence-images';
import { useHaptics } from '@/hooks/use-haptics';
import { useCreateReport } from '@/hooks/use-reports';
import { useStyles, useThemeColors } from '@/hooks/use-theme';
import {
	CreateReportFormValues,
	CreateReportSchema,
} from '@/schemas/reports.zod';
import { createScreenStyles, createSharedStyles } from '@/styles/common';
import {
	Campus,
	FaultType,
	ImpactLevel,
	ReportType,
	ServiceType,
} from '@/types/domain.types';
import type { ApiCreateReportRequest } from '@/types/reports.types';
import { FAULT_TYPE_CONFIG, SERVICE_TYPE_CONFIG } from '@/utils/labels';
import { Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import {
	Image,
	ImageBackground,
	Pressable,
	ScrollView,
	StyleSheet,
	View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface NewReportFormProps {
	reportType: ReportType.FAULT | ReportType.SERVICE_REQUEST;
}

const LAST_SEDE_KEY = 'last_selected_sede';
const OTHER_SUBCATEGORY_OPTION = 'Otro';
const OTHER_SERVICE_SUBCATEGORY_OPTION = 'Otros materiales';

const FIELD_LABELS: Record<string, string> = {
	faultType: 'Tipo de falla',
	serviceType: 'Tipo de servicio',
	subcategory: 'Subcategoría',
	sede: 'Sede',
	location: 'Edificio / Aula',
	description: 'Detalles',
	impact: 'Impacto',
};

const IMPACT_COLORS: Record<ImpactLevel, string> = {
	[ImpactLevel.LOW]: brand.brutalistTeal,
	[ImpactLevel.MEDIUM]: brand.brutalistYellow,
	[ImpactLevel.HIGH]: brand.brutalistRed,
};

const isOtherSubcategory = (sub: string, isFault: boolean) =>
	isFault
		? sub === OTHER_SUBCATEGORY_OPTION
		: sub === OTHER_SERVICE_SUBCATEGORY_OPTION;

export default function NewReportForm({ reportType }: NewReportFormProps) {
	const router = useRouter();
	const createReportMutation = useCreateReport();
	const haptics = useHaptics();
	const insets = useSafeAreaInsets();

	const screenStyles = useStyles(() => createScreenStyles(insets));
	const sharedStyles = useStyles((c) => createSharedStyles(c));
	const styles = useStyles((c) => createStyles(c));
	const { colors } = useThemeColors();

	const isFault = reportType === ReportType.FAULT;

	const [isImageSheetOpen, setIsImageSheetOpen] = useState(false);
	const [previewUri, setPreviewUri] = useState<string | null>(null);
	const [otherSubcategory, setOtherSubcategory] = useState('');

	const {
		control,
		handleSubmit,
		setValue,
		reset,
		formState: { errors },
	} = useForm<CreateReportFormValues>({
		resolver: zodResolver(CreateReportSchema),
		mode: 'onChange',
		defaultValues: {
			type: reportType,
			faultType: undefined,
			serviceType: undefined,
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

	const formValues = useWatch({ control });
	const watchedFaultType = useWatch({ control, name: 'faultType' });
	const watchedServiceType = useWatch({ control, name: 'serviceType' });
	const watchedSubcategory = useWatch({ control, name: 'subcategory' });
	const watchedSede = useWatch({ control, name: 'sede' });

	const selectedSubcategories = isFault
		? watchedFaultType
			? [
					...FAULT_SUBCATEGORIES[watchedFaultType],
					OTHER_SUBCATEGORY_OPTION,
				]
			: undefined
		: watchedServiceType
			? SERVICE_SUBCATEGORIES[watchedServiceType]
			: undefined;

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

	const missingFields = useMemo(() => {
		const missing = new Set<string>();
		const result = CreateReportSchema.safeParse(formValues);
		if (!result.success) {
			result.error.issues.forEach((issue) => {
				const key = String(issue.path[0] ?? '');
				if (key) missing.add(key);
			});
		}
		if (
			isOtherSubcategory(watchedSubcategory, isFault) &&
			!otherSubcategory.trim()
		) {
			missing.add('subcategory');
		}
		return Array.from(missing);
	}, [formValues, watchedSubcategory, otherSubcategory, isFault]);

	const onSubmit = (values: CreateReportFormValues) => {
		const finalSubcategory = isOtherSubcategory(values.subcategory, isFault)
			? otherSubcategory.trim()
			: values.subcategory;

		const payload: Omit<ApiCreateReportRequest, 'evidenceUrls'> = isFault
			? {
					type: ReportType.FAULT,
					faultType: values.faultType,
					subcategory: finalSubcategory,
					sede: values.sede,
					location: values.location,
					description: values.description ?? '',
					impact: values.impact,
				}
			: {
					type: ReportType.SERVICE_REQUEST,
					serviceType: values.serviceType,
					subcategory: finalSubcategory,
					sede: values.sede,
					location: values.location,
					description: values.description ?? '',
				};

		createReportMutation.mutate(
			{ data: payload, evidenceUris: isFault ? evidenceImages : [] },
			{
				onSuccess: (response) => {
					const currentSede = values.sede;
					reset({
						type: reportType,
						faultType: undefined,
						serviceType: undefined,
						subcategory: '',
						sede: currentSede,
						location: '',
						description: '',
						evidenceUrls: [],
						impact: ImpactLevel.LOW,
					});
					setOtherSubcategory('');
					clearEvidenceImages();

					router.push(`/reports/${response.id}`);
				},
			},
		);
	};

	const typeConfigEntries = (
		Object.entries(isFault ? FAULT_TYPE_CONFIG : SERVICE_TYPE_CONFIG) as [
			FaultType | ServiceType,
			(
				| (typeof FAULT_TYPE_CONFIG)[FaultType]
				| (typeof SERVICE_TYPE_CONFIG)[ServiceType]
			),
		][]
	).map(([key, config]) => ({ key, config }));

	const typeOptionsRows: (typeof typeConfigEntries)[] = [];
	for (let i = 0; i < typeConfigEntries.length; i += 2) {
		typeOptionsRows.push(typeConfigEntries.slice(i, i + 2));
	}

	// ====================================================================================
	// RENDER
	// ====================================================================================
	return (
		<KeyboardAvoidingView>
			<ScrollView
				className="flex-1"
				contentContainerStyle={[
					screenStyles.screen,
					styles.screenContent,
				]}
				showsVerticalScrollIndicator={false}
			>
				<ImageBackground
					source={
						isFault
							? require('@/assets/images/header-new-fault.webp')
							: require('@/assets/images/header-new-service.webp')
					}
					style={styles.headerImage}
				>
					<LinearGradient
						colors={['transparent', 'rgba(0, 0, 0, 1)']}
						style={styles.headerGradient}
					>
						<View style={styles.headerTitleContainer}>
							<StyledText
								variant="super"
								style={styles.headerTitle}
							>
								{isFault
									? 'Reportar una Falla'
									: 'Solicitar un servicio'}
							</StyledText>
						</View>
					</LinearGradient>
				</ImageBackground>

				<SectionTitle
					title={isFault ? '¿Qué pasó?' : '¿Qué necesitas?'}
					indicatorClassName={
						isFault ? 'bg-brutalist-purple' : 'bg-brutalist-teal'
					}
				/>

				<View style={[sharedStyles.card, styles.card]}>
					<View style={styles.labelRow}>
						<StyledText variant="labelBold">
							{isFault ? 'Tipo de falla' : 'Tipo de servicio'}
						</StyledText>
						<StyledText variant="labelBold" style={styles.required}>
							*
						</StyledText>
					</View>

					<Controller
						control={control}
						name={isFault ? 'faultType' : 'serviceType'}
						render={({ field: { value, onChange } }) => (
							<View style={styles.typeOptionsGrid}>
								{typeOptionsRows.map((row, rowIndex) => (
									<View
										key={rowIndex}
										style={styles.typeOptionsRow}
									>
										{row.map(({ key, config }) => {
											const isSelected = value === key;

											return (
												<Box
													borderRadius={12}
													shadowOffset={0.5}
													key={key}
													className="flex-1"
													contentStyle={[
														styles.typeOptionContent,
														isSelected && {
															backgroundColor:
																config.color,
														},
													]}
													onPress={() => {
														onChange(key);
														setValue(
															'subcategory',
															'',
															{
																shouldValidate: false,
																shouldTouch: false,
															},
														);
														setOtherSubcategory('');
													}}
												>
													<Ionicons
														name={config.icon}
														size={24}
														color={
															isSelected
																? config.textColor
																: colors.onSurface
														}
													/>
													<StyledText
														variant="captionBold"
														style={{
															color: isSelected
																? config.textColor
																: colors.onSurface,
														}}
													>
														{config.label}
													</StyledText>
												</Box>
											);
										})}
										{row.length === 1 && (
											<View
												style={styles.typeOptionSpacer}
											/>
										)}
									</View>
								))}
							</View>
						)}
					/>
					{(isFault ? errors.faultType : errors.serviceType) && (
						<StyledText style={styles.formError}>
							{
								(isFault
									? errors.faultType
									: errors.serviceType
								)?.message
							}
						</StyledText>
					)}

					{selectedSubcategories && (
						<View>
							<View style={styles.labelRow}>
								<StyledText variant="labelBold">
									Subcategoría
								</StyledText>
								<StyledText
									variant="labelBold"
									style={styles.required}
								>
									*
								</StyledText>
							</View>

							<Controller
								control={control}
								name="subcategory"
								render={({ field: { value, onChange } }) => (
									<View style={styles.subcategoryList}>
										{selectedSubcategories.map((sub) => {
											const isSelected = value === sub;

											return (
												<Pressable
													key={sub}
													style={
														styles.subcategoryItem
													}
													onPress={() => {
														haptics.light();
														onChange(sub);
														if (
															!isOtherSubcategory(
																sub,
																isFault,
															)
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
																? brand.primary
																: colors.onSurface
														}
													/>
													<StyledText
														variant="body"
														className={
															isSelected
																? 'font-sans-bold'
																: undefined
														}
													>
														{sub}
													</StyledText>
												</Pressable>
											);
										})}
									</View>
								)}
							/>
							{errors.subcategory && (
								<StyledText style={styles.formError}>
									{errors.subcategory.message}
								</StyledText>
							)}

							{isOtherSubcategory(
								watchedSubcategory,
								isFault,
							) && (
								<View style={styles.customInputContainer}>
									<Input>
										<Input.Label required>
											{isFault
												? 'Especifique la falla'
												: 'Especifique el material / servicio'}
										</Input.Label>
										<Input.Container>
											<Input.Icon name="create-outline" />
											<Input.Field
												placeholder={
													isFault
														? 'Describe brevemente el tipo de falla...'
														: 'Describe qué material o servicio necesitas...'
												}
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
								<Input.Label required={isFault}>
									{isFault
										? 'Detalles'
										: 'Detalles (Opcional)'}
								</Input.Label>
								<Input.Container>
									<Input.Icon name="chatbubble-ellipses-outline" />
									<Input.Field
										placeholder={
											isFault
												? 'Describe el problema...'
												: 'Describe lo que necesitas con mayor detalle...'
										}
										value={value}
										onChangeText={onChange}
										onBlur={onBlur}
										multiline
										numberOfLines={4}
										textAlignVertical="top"
										style={styles.descriptionInput}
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

				<View
					style={[sharedStyles.card, styles.card, styles.whereCard]}
				>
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
								value={selectedCampus}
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
									{isFault
										? 'Edificio / Aula'
										: 'Edificio / Área'}
								</Input.Label>
								<Input.Container>
									<Input.Icon name="location-outline" />
									<Input.Field
										placeholder={
											isFault
												? 'EJ. Edificio C, Aula 4'
												: 'Ej. Pasillo norte, planta baja'
										}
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

				{isFault && (
					<>
						<SectionTitle
							title="Evidencia (Opcional)"
							subtitle="Adjunta hasta 2 fotos del problema."
							indicatorClassName="bg-brutalist-orange"
						/>

						<View style={[sharedStyles.card, styles.card]}>
							<Pressable
								onPress={() => {
									haptics.light();
									setIsImageSheetOpen(true);
								}}
								disabled={
									evidenceImages.length >= 2 || isProcessing
								}
								style={[
									styles.evidenceAdd,
									evidenceImages.length >= 2
										? styles.evidenceAddSolid
										: styles.evidenceAddDashed,
								]}
							>
								<Ionicons
									name="camera-outline"
									size={36}
									color={colors.onSurface}
								/>
								<StyledText
									variant="bodyBold"
									style={styles.evidenceAddTitle}
								>
									{isProcessing
										? 'Procesando foto...'
										: evidenceImages.length >= 2
											? 'Límite alcanzado'
											: 'Agregar fotos'}
								</StyledText>
								<StyledText
									variant="caption"
									muted
									style={styles.evidenceAddHint}
								>
									máx. 2
								</StyledText>
							</Pressable>

							<BottomSheet
								isOpen={isImageSheetOpen}
								onClose={() => setIsImageSheetOpen(false)}
								title="Seleccionar Evidencia"
							>
								<View style={styles.bottomSheetActions}>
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
								<View style={styles.evidenceRow}>
									{evidenceImages.map((imageUri) => (
										<View
											key={imageUri}
											style={styles.evidenceThumbnail}
										>
											<Pressable
												style={styles.evidenceThumbnail}
												onPress={() => {
													haptics.light();
													setPreviewUri(imageUri);
												}}
											>
												<Image
													source={{ uri: imageUri }}
													style={styles.evidenceImage}
													resizeMode="cover"
												/>
											</Pressable>
											<Pressable
												onPress={() => {
													haptics.light();
													removeEvidenceImage(
														imageUri,
													);
												}}
												style={styles.evidenceRemoveBtn}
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

							<EvidencePreviewModal
								url={previewUri}
								onClose={() => setPreviewUri(null)}
							/>
						</View>

						<SectionTitle
							title="Consideró que..."
							subtitle="¿Esta falla impide las actividades normales?"
							indicatorClassName="bg-brutalist-pink"
						/>

						<View style={[sharedStyles.card, styles.card]}>
							<View style={styles.labelRow}>
								<StyledText variant="labelBold">
									Impacto
								</StyledText>
								<StyledText
									variant="h2"
									style={styles.required}
								>
									*
								</StyledText>
							</View>

							<Controller
								control={control}
								name="impact"
								render={({ field: { value, onChange } }) => (
									<View style={styles.subcategoryList}>
										{impactOptions.map((impact) => {
											const isSelected =
												value === impact.value;
											const impactColor =
												IMPACT_COLORS[
													impact.value as ImpactLevel
												];

											return (
												<Pressable
													key={impact.value}
													onPress={() => {
														haptics.light();
														onChange(impact.value);
													}}
													style={styles.impactShadow}
												>
													<View
														style={[
															styles.impactSurface,
															isSelected && {
																borderColor:
																	impactColor,
															},
														]}
													>
														<View
															style={[
																styles.impactDot,
																{
																	backgroundColor:
																		impactColor,
																},
															]}
														/>
														<View
															style={
																styles.impactInfo
															}
														>
															<StyledText variant="labelBold">
																{impact.label}
															</StyledText>
															<StyledText
																variant="caption"
																muted
																style={
																	styles.impactDescription
																}
															>
																{
																	impact.description
																}
															</StyledText>
														</View>
														{isSelected && (
															<View
																style={[
																	styles.impactCheck,
																	{
																		backgroundColor:
																			impactColor,
																	},
																]}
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
								<StyledText style={styles.formError}>
									{errors.impact.message}
								</StyledText>
							)}
						</View>
					</>
				)}

				{missingFields.length > 0 && (
					<View style={[sharedStyles.card, { gap: spacing.sp3 }]}>
						<View style={styles.missingHeader}>
							<StyledText variant="bodyBold">
								Campos faltantes
							</StyledText>
						</View>
						<View style={styles.missingList}>
							{missingFields.map((key) => (
								<View key={key} style={styles.missingItem}>
									<Ionicons
										name="close-circle"
										size={18}
										color={brand.brutalistRed}
									/>
									<StyledText variant="bodyMedium">
										{FIELD_LABELS[key] ?? key}
									</StyledText>
								</View>
							))}
						</View>
					</View>
				)}

				<View style={styles.submitContainer}>
					<Button
						variant="primary"
						onPress={handleSubmit(onSubmit)}
						disabled={
							missingFields.length > 0 ||
							createReportMutation.isPending
						}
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

const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		screenContent: {
			flexGrow: 1,
		},
		headerImage: {
			height: 160,
			overflow: 'hidden',
			borderRadius: rounded.rnd3xl,
		},
		headerGradient: {
			flex: 1,
			justifyContent: 'flex-end',
			padding: spacing.sp4,
		},
		headerTitleContainer: {
			alignItems: 'center',
		},
		headerTitle: {
			fontSize: fontSizes.fz4xl.size,
			lineHeight: fontSizes.fz4xl.lineHeight,
			color: '#FFFFFF',
			textAlign: 'center',
		},
		card: {
			gap: spacing.sp4,
		},
		labelRow: {
			flexDirection: 'row',
			alignItems: 'center',
		},
		required: {
			color: brand.brutalistRed,
		},
		typeOptionsGrid: {
			gap: spacing.sp2,
		},
		typeOptionsRow: {
			flexDirection: 'row',
			gap: spacing.sp2,
		},
		typeOptionContent: {
			width: '100%',
			flexDirection: 'column',
			alignItems: 'center',
			justifyContent: 'center',
			gap: spacing.sp1,
			padding: spacing.sp3,
			backgroundColor: colors.surfaceContainerHigh,
		},
		typeOptionSpacer: {
			flex: 1,
		},
		subcategoryList: {
			gap: spacing.sp3,
		},
		subcategoryItem: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: spacing.sp3,
		},
		customInputContainer: {
			marginTop: spacing.sp4,
		},
		formError: {
			color: brand.brutalistRed,
			fontWeight: '700',
			fontSize: 14,
			marginTop: spacing.sp1,
		},
		descriptionInput: {
			height: 128,
			paddingTop: spacing.sp3,
		},
		whereCard: {
			zIndex: 50,
		},
		evidenceAdd: {
			alignItems: 'center',
			justifyContent: 'center',
			paddingVertical: 48,
			paddingHorizontal: spacing.sp4,
			borderRadius: 16,
			borderWidth: 2,
			borderColor: colors.outline,
			backgroundColor: colors.surfaceContainer,
		},
		evidenceAddDashed: {
			borderStyle: 'dashed',
		},
		evidenceAddSolid: {
			borderStyle: 'solid',
		},
		evidenceAddTitle: {
			marginTop: spacing.sp3,
			textAlign: 'center',
		},
		evidenceAddHint: {
			marginTop: spacing.sp1,
			textAlign: 'center',
		},
		bottomSheetActions: {
			gap: spacing.sp3,
			paddingVertical: spacing.sp2,
		},
		evidenceRow: {
			flexDirection: 'row',
			gap: spacing.sp3,
			marginTop: spacing.sp4,
		},
		evidenceThumbnail: {
			width: 112,
			height: 112,
			borderRadius: 16,
			overflow: 'hidden',
			borderWidth: 2,
			borderColor: colors.outline,
			backgroundColor: '#FFFFFF',
		},
		evidenceImage: {
			width: '100%',
			height: '100%',
		},
		evidenceRemoveBtn: {
			position: 'absolute',
			top: spacing.sp1,
			right: spacing.sp1,
			borderRadius: 999,
			backgroundColor: 'rgba(0, 0, 0, 0.7)',
			padding: spacing.sp1,
		},
		impactShadow: {
			borderRadius: 16,
			backgroundColor: colors.shadow,
		},
		impactSurface: {
			borderRadius: 16,
			borderWidth: 2,
			borderColor: colors.outline,
			backgroundColor: colors.surfaceContainer,
			flexDirection: 'row',
			alignItems: 'center',
			padding: spacing.sp4,
			transform: [{ translateX: -2 }, { translateY: -2 }],
		},
		impactDot: {
			width: 16,
			height: 16,
			borderRadius: 8,
			marginRight: spacing.sp4,
		},
		impactInfo: {
			flex: 1,
		},
		impactDescription: {
			marginTop: spacing.sp1,
		},
		impactCheck: {
			width: 28,
			height: 28,
			borderRadius: 14,
			alignItems: 'center',
			justifyContent: 'center',
			marginLeft: spacing.sp3,
		},
		missingHeader: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: spacing.sp1_5,
		},
		missingList: {
			gap: spacing.sp2,
		},
		missingItem: {
			flexDirection: 'row',
			alignItems: 'center',
			gap: spacing.sp2,
		},
		submitContainer: {
			alignItems: 'flex-end',
			marginTop: spacing.sp4,
			marginBottom: 32,
		},
	});
