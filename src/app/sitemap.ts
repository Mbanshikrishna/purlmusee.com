import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
export default function sitemap(): MetadataRoute.Sitemap { const base="https://purlmusee.com"; return ["","/shop","/custom-order","/cart"].map(path=>({url:`${base}${path}`,lastModified:new Date()})).concat(products.map(p=>({url:`${base}/products/${p.id}`,lastModified:new Date()}))); }
