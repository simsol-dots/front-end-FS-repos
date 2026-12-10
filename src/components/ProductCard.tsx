

import type { CartInfer } from "@/lib/types/productType";
import Image from "next/image";

export default function ProductCard({
  title,
  price,
  description,
  category,
  image,
}: CartInfer) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-shadow hover:shadow-xl">
      <div className="flex h-64 items-center justify-center bg-gray-50 p-6">
        <Image
          src={image}
          alt={title}
          width={400}
          height={400}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col space-y-4 p-6">
        <div className="flex-1">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
            {category}
          </p>
          <h2 className="mt-1 text-xl font-bold text-gray-900">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-gray-600">{description}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Price</span>
          <span className="text-2xl font-bold text-gray-900">
            ${price.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          className="w-full rounded-xl bg-black px-5 py-3 font-semibold text-white transition-colors hover:bg-gray-800 active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}

