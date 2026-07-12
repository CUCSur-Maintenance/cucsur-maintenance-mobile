import StyledText from '@/components/common/styled-text';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

export type SelectOption = {
	label: string;
	value: string;
};

type SelectProps = {
	label: string;
	placeholder?: string;
	required?: boolean;
	value: SelectOption | null;
	options: SelectOption[];
	onChange: (option: SelectOption | null) => void;
};

export function Select({
	label,
	placeholder = 'Selecciona una opción...',
	required = false,
	value,
	options,
	onChange,
}: SelectProps) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<View className="relative z-50">
			<View className="mb-2 flex-row items-center">
				<StyledText variant="bodyBold" className="text-foreground">
					{label}
				</StyledText>

				{required && (
					<StyledText variant="bodyBold" className="text-red-500">
						*
					</StyledText>
				)}
			</View>

			<Pressable
				onPress={() => setIsOpen(!isOpen)}
				className="border-foreground flex-row items-center justify-between rounded-2xl border-2 bg-white px-4 py-4"
			>
				<StyledText
					variant="body"
					className={value ? 'text-foreground' : 'text-zinc-500'}
				>
					{value?.label ?? placeholder}
				</StyledText>

				<Ionicons
					name={isOpen ? 'chevron-up' : 'chevron-down'}
					size={22}
					color="black"
				/>
			</Pressable>

			{isOpen && (
				<View className="border-foreground mt-2 overflow-hidden rounded-2xl border-2 bg-white">
					

					{options.map((option) => {
						const isSelected = value?.value === option.value;

						return (
							<Pressable
								key={option.value}
								onPress={() => {
									onChange(option);
									setIsOpen(false);
								}}
								className={`flex-row items-center gap-3 px-4 py-3 ${
									isSelected ? 'bg-zinc-100' : 'bg-white'
								}`}
							>
								<View className="w-5">
									{isSelected && (
										<Ionicons
											name="checkmark"
											size={18}
											color="black"
										/>
									)}
								</View>

								<StyledText
									variant="body"
									className="text-foreground"
								>
									{option.label}
								</StyledText>
							</Pressable>
						);
					})}
				</View>
			)}
		</View>
	);
}
