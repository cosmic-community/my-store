// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCategoryBySlug, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.image

  return (
    <div>
      {/* Category Hero */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        {image ? (
          <img
            src={`${image.imgix_url}?w=2000&h=800&fit=crop&auto=format,compress`}
            alt={name}
            width={1200}
            height={400}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-brand-500 to-brand-700" />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center">
          <div className="container-custom text-white">
            <nav className="mb-4 text-sm">
              <Link href="/" className="text-gray-200 hover:text-white">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/categories" className="text-gray-200 hover:text-white">Categories</Link>
              <span className="mx-2">/</span>
              <span>{name}</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{name}</h1>
            {description && <p className="text-lg text-gray-200 max-w-2xl">{description}</p>}
          </div>
        </div>
      </div>

      <div className="py-12 md:py-16">
        <div className="container-custom">
          <p className="text-gray-600 mb-8">
            {products.length} {products.length === 1 ? 'product' : 'products'} in this category
          </p>

          {products.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-xl">
              <p className="text-gray-600 text-lg">No products in this category yet.</p>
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
    </div>
  )
}