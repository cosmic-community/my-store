import Link from 'next/link'
import { getFeaturedProducts, getAllCategories, getAllProducts } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'
import CategoryCard from '@/components/CategoryCard'

export default async function HomePage() {
  const [featuredProducts, categories, allProducts] = await Promise.all([
    getFeaturedProducts(),
    getAllCategories(),
    getAllProducts()
  ])

  const displayProducts = featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 4)

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-50 via-white to-brand-50 py-20 md:py-28 overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Discover Products You&apos;ll <span className="text-brand-600">Love</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Shop our curated collection of quality products. From electronics to fashion, we&apos;ve got everything you need.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                href="/products" 
                className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-md"
              >
                Shop Now
              </Link>
              <Link 
                href="/categories" 
                className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-3 rounded-lg font-semibold transition-colors border border-gray-200 shadow-sm"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="py-16 md:py-20">
          <div className="container-custom">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Shop by Category</h2>
                <p className="text-gray-600">Find exactly what you&apos;re looking for</p>
              </div>
              <Link href="/categories" className="text-brand-600 hover:text-brand-700 font-semibold">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.slice(0, 3).map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {displayProducts.length > 0 && (
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container-custom">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  {featuredProducts.length > 0 ? 'Featured Products' : 'Latest Products'}
                </h2>
                <p className="text-gray-600">Handpicked items just for you</p>
              </div>
              <Link href="/products" className="text-brand-600 hover:text-brand-700 font-semibold">
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayProducts.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gray-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Browse our complete catalog and discover amazing products at great prices.
          </p>
          <Link 
            href="/products" 
            className="inline-block bg-brand-600 hover:bg-brand-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            Explore All Products
          </Link>
        </div>
      </section>
    </div>
  )
}