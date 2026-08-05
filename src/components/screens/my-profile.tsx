import Avatar from '@/components/common/avatar';
import { Box } from '@/components/common/box';
import { Button } from '@/components/common/button';
import StyledText from '@/components/common/styled-text';
import { Input } from '@/components/forms/input';
import { PasswordInput } from '@/components/forms/password-input';
import AvatarEditor from '@/components/ui/avatar-editor';
import { DotBackground } from '@/components/ui/dot-background';
import KeyboardAvoidingView from '@/components/ui/keyboard-avoiding-view';
import TopAppBar from '@/components/ui/top-app-bar';
import { AvatarConfig, DEFAULT_AVATAR } from '@/constants/avatar-config';
import { useUpdateMyAvatar, useUpdateMyProfile } from '@/hooks/use-users';
import { cn, formatJoinDate } from '@/lib/utils';
import { MyProfileFormValues, myProfileSchema } from '@/schemas/users.zod';
import { useAuthStore } from '@/stores/use-auth-store';
import { Role, TechnicianSpecialty } from '@/types/domain.types';
import { ApiUpdateProfileRequest } from '@/types/users.types';
import { ROLE_CONFIG, TECHNICIAN_SPECIALTY_CONFIG } from '@/utils/labels';
import { Ionicons } from '@expo/vector-icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function MyProfileScreen() {
	const insets = useSafeAreaInsets();
	const user = useAuthStore((state) => state.user);

	// ==========================================
	// mutations
	// ==========================================
	const updateProfileMutation = useUpdateMyProfile();
	const updateAvatarMutation = useUpdateMyAvatar();

	// ==========================================
	// computed
	// ==========================================
	const roleConfig = user ? ROLE_CONFIG[user.role] : null;
	const specialtyConfig =
		user?.role === Role.TECHNICIAN && user?.specialty
			? TECHNICIAN_SPECIALTY_CONFIG[
					user?.specialty as TechnicianSpecialty
				]
			: null;

	// ==========================================
	// state
	// ==========================================
	const [isEditing, setIsEditing] = useState(false);
	const [avatarConfig, setAvatarConfig] = useState<AvatarConfig>(
		user?.avatar || DEFAULT_AVATAR,
	);
	const [isEditorOpen, setIsEditorOpen] = useState(false);

	// ==========================================
	// form
	// ==========================================
	const {
		control,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<MyProfileFormValues>({
		resolver: zodResolver(myProfileSchema),
		defaultValues: {
			name: user?.name ?? '',
			email: user?.email ?? '',
			password: '',
			confirmPassword: '',
		},
	});

	// ==========================================
	// handlers
	// ==========================================
	const handleStartEditing = () => {
		reset({
			name: user?.name ?? '',
			email: user?.email ?? '',
			password: '',
			confirmPassword: '',
		});
		setIsEditing(true);
	};

	const handleSaveAvatar = (newConfig: AvatarConfig) => {
		setAvatarConfig(newConfig);
		updateAvatarMutation.mutate(newConfig);
	};

	// ==========================================
	// onSubmit
	// ==========================================
	const onSubmit = (data: MyProfileFormValues) => {
		const payload: Partial<ApiUpdateProfileRequest> = {
			name: data.name,
			email: data.email,
		};

		if (data.password) {
			payload.password = data.password;
		}

		updateProfileMutation.mutate(payload, {
			onSuccess: () => {
				setIsEditing(false);
			},
		});
	};

	// ====================================================================================
	// RENDER
	// ====================================================================================
	return (
		<View className="bg-surface flex-1">
			<DotBackground />
			<TopAppBar />
			<KeyboardAvoidingView>
				<ScrollView
					className="flex-1"
					contentContainerStyle={{
						paddingTop: insets.top + 72,
						paddingBottom: insets.bottom + 20,
						paddingHorizontal: 20,
						gap: 16,
					}}
				>
					<StyledText variant="super">Mi Perfil</StyledText>

					{/* header */}
					<View className="card items-center gap-3">
						<Avatar
							config={user?.avatar || DEFAULT_AVATAR}
							size={80}
							shadowOffset={2}
						/>
						<View className="items-center">
							<StyledText variant="h3">{user?.name}</StyledText>
							<StyledText variant="caption" muted>
								{user?.email}
							</StyledText>
						</View>
						<View className="flex-row flex-wrap gap-1">
							<View
								className="tag"
								style={{
									backgroundColor: roleConfig?.color,
								}}
							>
								<Ionicons
									name={roleConfig?.icon}
									size={12}
									color={roleConfig?.textColor}
								/>
								<StyledText
									variant="caption"
									className="font-sans-semibold"
									style={{
										color: roleConfig?.textColor,
									}}
								>
									{roleConfig?.label}
								</StyledText>
							</View>
							{specialtyConfig && (
								<View
									className="tag"
									style={{
										backgroundColor: specialtyConfig.color,
									}}
								>
									<Ionicons
										name={specialtyConfig.icon}
										size={12}
										color={specialtyConfig.textColor}
									/>
									<StyledText
										variant="caption"
										className="font-sans-semibold"
										style={{
											color: specialtyConfig.textColor,
										}}
									>
										{specialtyConfig.label}
									</StyledText>
								</View>
							)}
							<View
								className={cn(
									'tag',
									user?.isActive
										? 'bg-green-200'
										: 'bg-red-200',
								)}
							>
								<StyledText
									variant="captionSemiBold"
									className={
										user?.isActive
											? 'text-green-900'
											: 'text-red-900'
									}
								>
									{user?.isActive ? 'Activo' : 'Inactivo'}
								</StyledText>
							</View>
						</View>

						<View className="divider" />

						{/* additional info */}
						<View className="w-full gap-1">
							{/* department */}
							<View className="flex-row items-center gap-2">
								<Ionicons name="business-outline" size={24} />
								<StyledText variant="label">
									{user?.department?.name ||
										'Sin Departamento'}
								</StyledText>
							</View>
							{/* joined date */}
							<View className="flex-row items-center gap-2">
								<Ionicons name="calendar-outline" size={24} />
								<StyledText variant="label">
									{formatJoinDate(user?.createdAt)}
								</StyledText>
							</View>
						</View>
					</View>

					<Box contentClassName="py-6 gap-4">
						{isEditing ? (
							<>
								<View className="flex-row items-center gap-1">
									<Ionicons name="person-outline" size={20} />
									<StyledText variant="h3">
										Información de la Cuenta
									</StyledText>
								</View>

								<View className="gap-2">
									{/* name field */}
									<Controller
										control={control}
										name="name"
										render={({
											field: { onChange, value },
										}) => (
											<Input hasError={!!errors.name}>
												<Input.Label>
													Nombre
												</Input.Label>
												<Input.Container>
													<Input.Icon name="person-outline" />
													<Input.Field
														value={value}
														onChangeText={onChange}
													/>
												</Input.Container>
												<Input.Error>
													{errors.name?.message}
												</Input.Error>
											</Input>
										)}
									/>

									{/* email field */}
									<Controller
										control={control}
										name="email"
										render={({
											field: { onChange, value },
										}) => (
											<Input hasError={!!errors.email}>
												<Input.Label>
													Correo
												</Input.Label>
												<Input.Container>
													<Input.Icon name="mail-outline" />
													<Input.Field
														value={value}
														onChangeText={onChange}
														autoCapitalize="none"
														keyboardType="email-address"
													/>
												</Input.Container>
												<Input.Error>
													{errors.email?.message}
												</Input.Error>
											</Input>
										)}
									/>
								</View>

								{/* avatar */}
								<StyledText variant="labelBold">
									Avatar
								</StyledText>
								<View className="flex-row items-center gap-4">
									<Avatar config={avatarConfig} size={80} />
									<Button
										variant="secondary"
										onPress={() => setIsEditorOpen(true)}
										disabled={
											updateAvatarMutation.isPending
										}
									>
										<Button.Text className="text-sm uppercase">
											Personalizar
										</Button.Text>
									</Button>
								</View>

								{/* divider */}
								<View className="divider-dashed" />

								<StyledText variant="bodyBold">
									Actualizar Contraseña
								</StyledText>

								<View className="gap-2">
									<Controller
										control={control}
										name="password"
										render={({
											field: { onChange, value },
										}) => (
											<PasswordInput
												icon="key-outline"
												label="Nueva Contraseña"
												placeholder="Opcional (mínimo 8 caracteres)"
												value={value}
												onChangeText={onChange}
												error={errors.password?.message}
											/>
										)}
									/>
									<Controller
										control={control}
										name="confirmPassword"
										render={({
											field: { onChange, value },
										}) => (
											<PasswordInput
												icon="shield-checkmark-outline"
												label="Confirmar Contraseña"
												placeholder="••••••••"
												value={value}
												onChangeText={onChange}
												error={
													errors.confirmPassword
														?.message
												}
											/>
										)}
									/>
								</View>

								{/* buttons group */}
								<View className="flex-row justify-end gap-2">
									<Button
										variant="nothing"
										onPress={() => setIsEditing(false)}
										disabled={
											updateProfileMutation.isPending
										}
									>
										<Button.Text className="uppercase">
											Cancelar
										</Button.Text>
									</Button>
									<Button
										onPress={handleSubmit(onSubmit)}
										disabled={
											updateProfileMutation.isPending
										}
									>
										<Button.Icon>
											{updateProfileMutation.isPending ? (
												<ActivityIndicator
													size="small"
													color="white"
												/>
											) : (
												<Ionicons
													name="save"
													size={16}
													color="white"
												/>
											)}
										</Button.Icon>
										<Button.Text className="uppercase">
											Guardar
										</Button.Text>
									</Button>
								</View>
							</>
						) : (
							<>
								<Button
									className="self-end"
									onPress={handleStartEditing}
								>
									<Button.Icon>
										<Ionicons
											name="pencil"
											size={16}
											color="white"
										/>
									</Button.Icon>
									<Button.Text className="text-sm uppercase">
										Editar
									</Button.Text>
								</Button>

								<View className="flex-row items-center gap-1">
									<Ionicons name="person-outline" size={20} />
									<StyledText variant="h3">
										Información de la Cuenta
									</StyledText>
								</View>

								{/* name */}
								<View>
									<StyledText variant="captionBold" muted>
										Nombre
									</StyledText>
									<StyledText variant="bodyMedium">
										{user?.name}
									</StyledText>
								</View>

								{/* email */}
								<View>
									<StyledText variant="captionBold" muted>
										Correo
									</StyledText>
									<StyledText variant="bodyMedium">
										{user?.email}
									</StyledText>
								</View>

								{/* password */}
								<View>
									<StyledText variant="captionBold" muted>
										Contraseña
									</StyledText>
									<StyledText variant="bodyMedium">
										••••••••
									</StyledText>
								</View>
							</>
						)}

						{/* bottom decoration */}
						<View className="bg-brutalist-cyan absolute right-0 bottom-0 left-0 h-1 grow" />
					</Box>
				</ScrollView>
			</KeyboardAvoidingView>

			<AvatarEditor
				isOpen={isEditorOpen}
				onClose={() => setIsEditorOpen(false)}
				initialConfig={avatarConfig}
				onSave={handleSaveAvatar}
			/>
		</View>
	);
}
