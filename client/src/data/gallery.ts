export type GalleryImage = {
  id?: number;
  imageUrl: string;
  altText: string;
};

export const galleryAreas = [
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'education', label: 'Education' },
  { id: 'healthcare', label: 'Healthcare' },
] as const;

export type GalleryArea = (typeof galleryAreas)[number]['id'];

export type GalleryCard = {
  id?: number;
  area: GalleryArea;
  title: string;
  caption: string;
  images: GalleryImage[];
};

export type GalleryContent = {
  cards: GalleryCard[];
};
