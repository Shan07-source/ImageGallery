import type { Photo, PhotoApiResponse } from '../../types/photo.types';

/**
 * TEMPORARY IMAGE STRATEGY:
 * The current data source does not guarantee valid or accessible image URLs.
 * To prevent broken images and improve UX, we fallback to a predefined pool
 * of placeholder images (Picsum).
 *
 * A random image is assigned per item to mimic realistic content distribution.
 *
 * TODO:
 * Replace with actual backend-provided image URLs once available.
 */
// Array of image URLs
const imageUrls = [
   "https://picsum.photos/seed/img1/600/400",
  "https://picsum.photos/seed/img2/600/400",
  "https://picsum.photos/seed/img3/600/400",
  "https://picsum.photos/seed/img4/600/400",
  "https://picsum.photos/seed/img5/600/400",
  "https://picsum.photos/seed/img6/600/400",
  "https://picsum.photos/seed/img7/600/400",
  "https://picsum.photos/seed/img8/600/400"
];

// Function to pick a random image
function getRandomImage() {
  const randomIndex = Math.floor(Math.random() * imageUrls.length);
  return imageUrls[randomIndex];
}

export function normalizePhoto(
  raw: PhotoApiResponse,
  index: number = 0,
): Photo {
  return {
    id: raw.id,
    title: raw.title,
    url: getRandomImage(),
    thumbnailUrl: raw.thumbnailUrl,
    author: raw.album?.user?.name ?? 'Unknown Artist',
    // API doesn't provide description — synthesize a plausible one
    description: `A stunning photograph titled "${raw.title}" captured by ${
      raw.album?.user?.name ?? 'an unknown artist'
    }. This piece is part of a curated collection showcasing exceptional visual storytelling.`,
    // Seed deterministic likes count from ID so it remains stable across renders
    likes: ((parseInt(raw.id, 10) * 7 + index * 13) % 500) + 10,
  };
}

export function normalizePhotos(raws: PhotoApiResponse[]): Photo[] {
  return raws.map((raw, i) => normalizePhoto(raw, i));
}
