
import { PlaceHolderImages as appImages, type ImagePlaceholder as appType } from '@/app/lib/image-data';

export type ImagePlaceholder = appType;

export const PlaceHolderImages: ImagePlaceholder[] = appImages || [];
