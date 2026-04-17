// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getProductBySlug, getReviewsByProduct, getMetafieldValue } from '@/lib/cosmic'
import ProductGallery from '@/components/ProductGallery'
import ReviewCard from '@/components/ReviewCard'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const reviews = await getReviewsByProduct(product.id)

  const name = getMetafieldValue(product.metadata?.name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = product.metadata?.price
  const sku = getMetafieldValue(product.metadata?.sku)
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const stockQty = product.metadata?.stock_quantity
  const category = product.metadata?.category
  const variants = product.metadata?.variants || []
  const featured = product.metadata?.featured

  const statusColor = inventoryStatus?.toLowerCase().includes('out')
    ? 'bg-red-100 text-red-700'
    : inventoryStatus?.toLowerCase().includes('low')
    ? 'bg-yellow-100 text-yellow-700'
    : 'bg-green-100 text-green-700'

  // Calculate average rating
  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => {
        const ratingRaw = r.metadata?.rating
        const rating = typeof ratingRaw === 'number' 
          ? ratingRaw 
          : parseInt(getMetafieldValue(ratingRaw)) || 0
        return sum + rating
      }, 0) / reviews.length
    : 0

  return (
    <div className="py-8 md:py-12">
      <div className="container-custom">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm">
          <Link href="/" className="text-gray-500 hover:text-brand-600">Home</Link>
          <span className="text-gray-400 mx-2">/</span>
          <Link href="/products" className="text-gray-500 hover:text-brand-600">Products</Link>
          <span className="text-gray-400 mx-2">/</span>
          <span className="text-gray-900">{name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ProductGallery
            mainImage={product.metadata?.main_image}
            gallery={product.metadata?.gallery}
            alt={name}
          />

          <div>
            {category && (
              <Link 
                href={`/categories/${category.slug}`}
                className="text-sm text-brand-600 hover:text-brand-700 font-medium uppercase tracking-wide"
              >
                {getMetafieldValue(category.metadata?.name) || category.title}
              </Link>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">{name}</h1>

            {/* Rating summary */}
            {reviews.length > 0 && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-0.5 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < Math.round(avgRating) ? 'text-yellow-400' : 'text-gray-300'}>★</span>
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {avgRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
                </span>
              </div>
            )}

            {price !== undefined && price !== null && (
              <p className="text-3xl font-bold text-gray-900 mb-6">
                ${typeof price === 'number' ? price.toFixed(2) : price}
              </p>
            )}

            <div className="flex flex-wrap gap-2 mb-6">
              {featured && (
                <span className="bg-brand-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Featured
                </span>
              )}
              {inventoryStatus && (
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor}`}>
                  {inventoryStatus}
                </span>
              )}
              {stockQty !== undefined && stockQty !== null && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                  {stockQty} in stock
                </span>
              )}
            </div>

            {description && (
              <div className="prose prose-gray mb-6">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{description}</p>
              </div>
            )}

            {sku && (
              <p className="text-sm text-gray-500 mb-4">
                <span className="font-medium">SKU:</span> {sku}
              </p>
            )}

            {/* Variants */}
            {variants && variants.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Available Variants</h3>
                <div className="space-y-2">
                  {variants.map((variant, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div>
                        <p className="font-medium text-gray-900">
                          {getMetafieldValue(variant.variant_name) || `Variant ${i + 1}`}
                        </p>
                        {variant.sku && (
                          <p className="text-xs text-gray-500">SKU: {getMetafieldValue(variant.sku)}</p>
                        )}
                      </div>
                      <div className="text-right">
                        {variant.price !== undefined && variant.price !== null && (
                          <p className="font-bold text-gray-900">
                            ${typeof variant.price === 'number' ? variant.price.toFixed(2) : variant.price}
                          </p>
                        )}
                        {variant.stock !== undefined && variant.stock !== null && (
                          <p className="text-xs text-gray-500">{variant.stock} in stock</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button className="w-full bg-brand-600 hover:bg-brand-700 text-white py-4 rounded-lg font-semibold text-lg transition-colors shadow-md">
              Add to Cart
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        {reviews.length > 0 && (
          <div className="mt-16 pt-12 border-t border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Customer Reviews ({reviews.length})
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}