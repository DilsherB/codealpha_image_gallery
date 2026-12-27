export type Category = "All" | "Nature" | "Architecture" | "Urban" | "Minimal";

export interface GalleryImage {
  id: number;
  title: string;
  category: Exclude<Category, "All">;
  photographer: string;
  location: string;
  src: string;
}

export const CATEGORIES: Category[] = [
  "All",
  "Nature",
  "Architecture",
  "Urban",
  "Minimal",
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 1,
    title: "Alpine Mist",
    category: "Nature",
    photographer: "Elena Rostova",
    location: "Dolomites, Italy",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Concrete Curves",
    category: "Architecture",
    photographer: "Marcus Chen",
    location: "Tokyo, Japan",
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Neon Rain",
    category: "Urban",
    photographer: "Kenji Sato",
    location: "Shinjuku, Japan",
    src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Silent Dune",
    category: "Minimal",
    photographer: "Layla Al-Farsi",
    location: "Namib Desert",
    src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Emerald Canopy",
    category: "Nature",
    photographer: "Jonas Lindqvist",
    location: "Olympic National Park",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 6,
    title: "Glass Atrium",
    category: "Architecture",
    photographer: "Sofia Rossi",
    location: "Milan, Italy",
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 7,
    title: "Midnight Crossing",
    category: "Urban",
    photographer: "David Park",
    location: "Seoul, South Korea",
    src: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 8,
    title: "Soft Geometry",
    category: "Minimal",
    photographer: "Claire Dubois",
    location: "Paris, France",
    src: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 9,
    title: "Northern Ridge",
    category: "Nature",
    photographer: "Erik Holm",
    location: "Lofoten, Norway",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 10,
    title: "Brutalist Light",
    category: "Architecture",
    photographer: "Nadia Kowalski",
    location: "Berlin, Germany",
    src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 11,
    title: "Subway Rush",
    category: "Urban",
    photographer: "Mateo Silva",
    location: "New York, USA",
    src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 12,
    title: "Still Water",
    category: "Minimal",
    photographer: "Hana Kim",
    location: "Jeju Island",
    src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80",
  },
];