import type { ProductCategory } from "@/lib/supabase";

import americanoPhoto from "@/KWU asset/americano.png";
import americanoBundlePhoto from "@/KWU asset/americano + dessert.png";
import americanoCranberryPhoto from "@/KWU asset/americano cranberry.png";
import cranberryBundlePhoto from "@/KWU asset/cranberry + dessert.png";
import dessertPhoto from "@/KWU asset/dessert oreo png.png";
import gulaArenBundlePhoto from "@/KWU asset/gula aren + dessert.png";
import gulaArenPhoto from "@/KWU asset/kopi gula aren.png";
import logoPhoto from "@/KWU asset/LOGO PRODUCT PNG.png";

const productPresentation: Record<string, { photo: string; photoClass: string }> = {
  "Kopi Americano": { photo: americanoPhoto, photoClass: "product-photo--latte" },
  "Americano Cranberry": {
    photo: americanoCranberryPhoto,
    photoClass: "product-photo--cappuccino",
  },
  "Kopi Susu Gula Aren": { photo: gulaArenPhoto, photoClass: "product-photo--croissant" },
  "Dessert Oreo": { photo: dessertPhoto, photoClass: "product-photo--snack" },
  "Paket SKS": { photo: americanoBundlePhoto, photoClass: "product-photo--latte" },
  "Paket EPRT": { photo: cranberryBundlePhoto, photoClass: "product-photo--cappuccino" },
  "Paket TAK": { photo: gulaArenBundlePhoto, photoClass: "product-photo--croissant" },
};

const productPhotoClassByCategory: Record<ProductCategory, string> = {
  Kopi: "product-photo--latte",
  Dessert: "product-photo--snack",
  Bundling: "product-photo--cappuccino",
};

export function getProductPresentation(
  productName: string,
  category: ProductCategory,
  imageUrl: string | null,
): { photo: string; photoClass: string } {
  const presentation = productPresentation[productName];

  return {
    photo: imageUrl || presentation?.photo || logoPhoto,
    photoClass: presentation?.photoClass ?? productPhotoClassByCategory[category],
  };
}
