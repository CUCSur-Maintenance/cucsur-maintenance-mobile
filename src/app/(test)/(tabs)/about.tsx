import Avatar from '@/components/common/avatar';
import { Button } from '@/components/common/button';
import StyledText from '@/components/common/styled-text';
import AvatarEditor from '@/components/ui/avatar-editor';
import { AvatarConfig, DEFAULT_AVATAR } from '@/constants/avatar-config';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function About() {
	const insets = useSafeAreaInsets();
	const [isEditorOpen, setIsEditorOpen] = useState(false);
	const [avatarConfig, setAvatarConfig] =
		useState<AvatarConfig>(DEFAULT_AVATAR);

	return (
		<>
			<ScrollView
				contentContainerStyle={{
					paddingTop: insets.top + 72,
					paddingBottom: insets.bottom + 100,
					paddingHorizontal: 20,
					gap: 24,
				}}
			>
				<StyledText variant="h1">About</StyledText>

				<Link
					className="text-lg font-bold text-blue-500 underline"
					href="/(test)/notifications"
				>
					Notificaciones
				</Link>

				<View className="flex-row items-center justify-around py-4">
					<Avatar
						config={avatarConfig}
						size={80}
						shape="circle"
						showShadow
					/>
					<Avatar
						config={avatarConfig}
						size={80}
						shape="rounded"
						showShadow
					/>
					<Avatar
						config={avatarConfig}
						size={80}
						shape="square"
						showShadow={false}
					/>
				</View>

				<Button onPress={() => setIsEditorOpen(true)}>
					<Button.Text>Editar Avatar</Button.Text>
				</Button>

				<Image
					source={require('@/assets/images/emojis/cold_face_3d.png')}
					style={{ width: 200, height: 200 }}
				/>
			</ScrollView>

			<AvatarEditor
				isOpen={isEditorOpen}
				onClose={() => setIsEditorOpen(false)}
				initialConfig={avatarConfig}
				onSave={(newConfig) => setAvatarConfig(newConfig)}
			/>
		</>
	);
}
