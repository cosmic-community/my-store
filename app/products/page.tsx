import { getAllProducts } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

export default async function ProductsPage() {
  const products = await getAllProducts()

  return (
    <div className="py-12 md:py-16">
      <div className="container-custom">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">All Products</h1>
          <p className="text-gray-600 text-lg">Browse our complete collection of {products.length} products</p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-xl">
            <p className="text-gray-600 text-lg">No products available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}