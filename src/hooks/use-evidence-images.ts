import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';

export function useEvidenceImages(maxImages = 2) {
	const [evidenceImages, setEvidenceImages] = useState<string[]>([]);

	const pickEvidenceImages = async () => {
		if (evidenceImages.length >= maxImages) {
			return;
		}

		const result = await ImagePicker.launchImageLibraryAsync({
			mediaTypes: ['images'],
			allowsMultipleSelection: true,
			selectionLimit: maxImages - evidenceImages.length,
			quality: 0.8,
		});

		if (!result.canceled) {
			const newImages = result.assets.map((asset) => asset.uri);

			setEvidenceImages((currentImages) => {
				const mergedImages = [...currentImages, ...newImages];

				return mergedImages.slice(0, maxImages);
			});
		}
	};

	const removeEvidenceImage = (imageUri: string) => {
		setEvidenceImages((currentImages) =>
			currentImages.filter((uri) => uri !== imageUri),
		);
	};

	const clearEvidenceImages = () => {
		setEvidenceImages([]);
	};

	return {
		evidenceImages,
		pickEvidenceImages,
		removeEvidenceImage,
		clearEvidenceImages,
	};
}