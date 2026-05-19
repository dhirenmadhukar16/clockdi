
import placeholderData from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Defensive export to ensure PlaceHolderImages is always an array
export const PlaceHolderImages: ImagePlaceholder[] = (placeholderData as any)?.placeholderImages || [];
