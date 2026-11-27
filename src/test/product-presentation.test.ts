import { describe, expect, it } from "vitest";

import { getProductPresentation } from "@/lib/product-presentation";

describe("product presentation", () => {
  it("uses the bundled product photo when no image URL is stored", () => {
    const mappedPhoto = getProductPresentation("Kopi Americano", "Kopi", null).photo;
    const fallbackPhoto = getProductPresentation("Produk baru", "Kopi", null).photo;

    expect(mappedPhoto).toBeTruthy();
    expect(mappedPhoto).not.toBe(fallbackPhoto);
  });

  it("prefers an explicitly stored image URL", () => {
    expect(
      getProductPresentation("Kopi Americano", "Kopi", "https://example.test/coffee.jpg").photo,
    ).toBe("https://example.test/coffee.jpg");
  });
});
