import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "@/lib/types/productType";

const PRODUCT_API_URL = "https://ishop.cheat.casa/api/v1/";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function findProductArray(response: unknown): unknown[] {
  if (Array.isArray(response)) return response;
  if (!isRecord(response)) return [];

  const candidates = [
    response.data,
    response.products,
    response.results,
    response.content,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate;
    if (isRecord(candidate)) {
      const nested = [
        candidate.data,
        candidate.products,
        candidate.results,
        candidate.content,
      ].find(Array.isArray);

      if (nested) return nested;
    }
  }

  return [];
}

function toText(value: unknown, fallback = ""): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function normalizeProduct(value: unknown, index: number): Product | null {
  if (!isRecord(value)) return null;

  const category = isRecord(value.category)
    ? toText(value.category.name, "Uncategorized")
    : toText(value.category, "Uncategorized");
  const images = Array.isArray(value.images) ? value.images : [];
  const price = Number(value.price ?? value.salePrice ?? 0);

  return {
    id:
      typeof value.id === "string" || typeof value.id === "number"
        ? value.id
        : index,
    title: toText(value.title, toText(value.name, "Untitled product")),
    description: toText(value.description, "No description available."),
    category,
    price: Number.isFinite(price) ? price : 0,
    image: toText(
      value.image,
      toText(value.thumbnail, toText(images[0], "")),
    ),
  };
}

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: PRODUCT_API_URL }),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => "products",
      transformResponse: (response: unknown) =>
        findProductArray(response)
          .map(normalizeProduct)
          .filter((product): product is Product => product !== null),
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
