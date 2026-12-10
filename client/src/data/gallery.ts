export type GalleryImage = {
  id?: number;
  imageUrl: string;
  altText: string;
};

export type GalleryCard = {
  id?: number;
  title: string;
  caption: string;
  images: GalleryImage[];
};

export type GalleryContent = {
  cards: GalleryCard[];
};
