export type Category = "Flowers" | "Bouquets" | "Tops" | "Headbands" | "Keychains";
export interface Product { id: string; name: string; category: Category; price: number; rating: number; reviews: number; image: string; colors: string[]; description: string; }
