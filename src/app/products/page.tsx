import ProductCard from "@/components/ProductCard";
import mockCartItems from "@/data/productData";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockCartItems.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </main>
  );
}
