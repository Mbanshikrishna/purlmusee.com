import { Product } from "@/types";
export const products: Product[] = [
 { id:"peony", name:"Blush Peony Stem", category:"Flowers", price:399, rating:4.9, reviews:46, image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85", colors:["Blush","Ivory","Rose"], description:"A forever-blooming peony, hand crocheted petal by petal in luxuriously soft cotton yarn." },
 { id:"sunshine", name:"Sunshine Daisy Bouquet", category:"Bouquets", price:1299, rating:5, reviews:31, image:"https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=900&q=85", colors:["Yellow","White","Lavender"], description:"A cheerful, long-lasting bunch of handmade daisies to brighten the everyday." },
 { id:"lilac-top", name:"Lilac Meadow Top", category:"Tops", price:1899, rating:4.8, reviews:24, image:"https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=900&q=85", colors:["Lilac","Cream","Pink"], description:"A delicate cropped crochet top tailored to your measurements and made for sunny days." },
 { id:"rose-band", name:"Rosette Headband", category:"Headbands", price:549, rating:4.9, reviews:18, image:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=900&q=85", colors:["Rose","Cream","Sage"], description:"A soft statement headband finished with a sweet hand-crocheted rosette." },
 { id:"cherry", name:"Cherry Charm Keychain", category:"Keychains", price:299, rating:4.9, reviews:53, image:"https://images.unsplash.com/photo-1519710887729-3b9d685a1c5e?auto=format&fit=crop&w=900&q=85", colors:["Cherry","Blueberry","Lemon"], description:"A tiny, joyful crochet companion for keys, bags, and gifting." },
 { id:"tulip", name:"Tulip Love Bouquet", category:"Bouquets", price:1599, rating:4.9, reviews:27, image:"https://images.unsplash.com/photo-1487070183336-b863922373d4?auto=format&fit=crop&w=900&q=85", colors:["Pink","Peach","White"], description:"A thoughtfully arranged tulip bouquet that stays lovely forever." }
];
export const categories = [
 { name:"Crochet Flowers", image:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80", category:"Flowers" },
 { name:"Wearable Art", image:"https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=600&q=80", category:"Tops" },
 { name:"Sweet Little Things", image:"https://images.unsplash.com/photo-1519710887729-3b9d685a1c5e?auto=format&fit=crop&w=600&q=80", category:"Keychains" }
];
