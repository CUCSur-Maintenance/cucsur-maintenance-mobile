import { useBlurTarget } from '@/context/blur-target-context';
import { rounded, spacing, ThemeColors } from '@/constants/theme';
import { useStyles, useThemeColors } from '@/hooks/use-theme';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import React, { useEffect } from 'react';
import { Modal, Platform, Pressable, StyleSheet, View } from 'react-native';
import {
	Gesture,
	GestureDetector,
	GestureHandlerRootView,
} from 'react-native-gesture-handler';
import Animated, {
	SlideInDown,
	useAnimatedStyle,
	useSharedValue,
	withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import StyledText from '../common/styled-text';

interface BottomSheetProps {
	isOpen: boolean;
	onClose: () => void;
	title?: string;
	children: React.ReactNode;
}

export default function BottomSheet({
	isOpen,
	onClose,
	title,
	children,
}: BottomSheetProps) {
	const { isDark } = useThemeColors();
	const styles = useStyles(createStyles);
	const translateY = useSharedValue(0);
	const blurRef = useBlurTarget();

	const handleClose = () => {
		Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
		onClose();
	};

	const panGesture = Gesture.Pan()
		.activeOffsetY([0, 10])
		.onUpdate((event) => {
			if (event.translationY > 0) {
				translateY.value = event.translationY;
			}
		})
		.onEnd((event) => {
			if (event.translationY > 100 || event.velocityY > 400) {
				translateY.value = withTiming(
					500,
					{ duration: 200 },
					(finished) => {
						if (finished) {
							scheduleOnRN(handleClose);
						}
					},
				);
			} else {
				translateY.value = withTiming(0, { duration: 200 });
			}
		});

	// Reset drag position when modal is closed
	useEffect(() => {
		if (!isOpen) {
			translateY.value = 0;
		}
	}, [isOpen, translateY]);

	const animatedSheetStyle = useAnimatedStyle(() => ({
		transform: [{ translateY: translateY.value }],
	}));

	return (
		<Modal
			transparent
			visible={isOpen}
			animationType="fade"
			onRequestClose={handleClose}
		>
			<GestureHandlerRootView style={styles.root}>
				<View style={styles.container}>
					{/* Backdrop */}
					<Pressable style={styles.backdrop} onPress={handleClose}>
						<BlurView
							intensity={50}
							tint={isDark ? 'dark' : 'light'}
							blurMethod="dimezisBlurViewSdk31Plus"
							blurTarget={
								(Platform.OS as string) === 'android'
									? blurRef
									: undefined
							}
							style={styles.backdropBlur}
						/>
					</Pressable>

					{/* Animated Sheet Window */}
					{isOpen && (
						<Animated.View
							entering={SlideInDown.springify()
								.damping(24)
								.mass(0.9)}
							style={[animatedSheetStyle, styles.sheet]}
						>
							{/* Draggable header area (Indicator + Title) */}
							<GestureDetector gesture={panGesture}>
								<View style={styles.handleArea}>
									<View style={styles.handleContainer}>
										<View style={styles.handle} />
									</View>

									{title && (
										<View style={styles.titleContainer}>
											<StyledText
												variant="super"
												style={styles.title}
											>
												{title}
											</StyledText>
										</View>
									)}
								</View>
							</GestureDetector>

							{/* Content Area */}
							<View style={styles.content}>{children}</View>
						</Animated.View>
					)}
				</View>
			</GestureHandlerRootView>
		</Modal>
	);
}

const createStyles = (c: ThemeColors) =>
	StyleSheet.create({
		root: {
			flex: 1,
		},
		container: {
			flex: 1,
			justifyContent: 'flex-end',
		},
		backdrop: {
			position: 'absolute',
			top: 0,
			left: 0,
			right: 0,
			bottom: 0,
		},
		backdropBlur: {
			flex: 1,
		},
		sheet: {
			backgroundColor: c.surfaceContainer,
			maxHeight: '88%',
			width: '100%',
			flexDirection: 'column',
			overflow: 'hidden',
			borderTopLeftRadius: 32,
			borderTopRightRadius: 32,
		},
		handleArea: {
			backgroundColor: 'transparent',
			borderTopLeftRadius: rounded.rnd3xl,
			borderTopRightRadius: rounded.rnd3xl,
		},
		handleContainer: {
			alignItems: 'center',
			paddingVertical: spacing.sp4,
		},
		handle: {
			backgroundColor: c.surfaceContainerHighest,
			height: spacing.sp1_5,
			width: spacing.sp12,
			borderRadius: 9999,
		},
		titleContainer: {
			borderColor: c.outlineVariant,
			borderBottomWidth: 1,
			paddingHorizontal: spacing.sp5,
			paddingBottom: spacing.sp3,
		},
		title: {
			textAlign: 'center',
		},
		content: {
			flexShrink: 1,
			paddingHorizontal: spacing.sp5,
			paddingTop: spacing.sp2,
			paddingBottom: spacing.sp6,
		},
	});
