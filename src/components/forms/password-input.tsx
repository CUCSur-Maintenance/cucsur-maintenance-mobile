import { useThemeColors } from '@/hooks/use-theme';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { forwardRef, useState } from 'react';
import { Pressable, TextInput, type TextInputProps } from 'react-native';
import { Input } from './input';

interface PasswordInputProps extends TextInputProps {
	label: string;
	error?: string;
	icon?: any;
}

export const PasswordInput = forwardRef<TextInput, PasswordInputProps>(
	({ label, error, icon, ...props }, ref) => {
		const [isVisible, setIsVisible] = useState(false);
		const { colors } = useThemeColors();

		const toggleVisibility = () => {
			Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
			setIsVisible(!isVisible);
		};

		return (
			<Input hasError={!!error}>
				<Input.Label required>{label}</Input.Label>
				<Input.Container>
					{icon && <Input.Icon name={icon} />}
					<Input.Field
						ref={ref}
						secureTextEntry={!isVisible}
						placeholder="••••••••"
						autoCapitalize="none"
						autoCorrect={false}
						{...props}
					/>
					<Pressable onPress={toggleVisibility} className="pr-4">
						<Feather
							name={isVisible ? 'eye-off' : 'eye'}
							size={22}
							color={colors.foreground}
						/>
					</Pressable>
				</Input.Container>
				<Input.Error>{error}</Input.Error>
			</Input>
		);
	},
);

PasswordInput.displayName = 'PasswordInput';
