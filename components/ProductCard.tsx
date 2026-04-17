import Link from 'next/link'
import { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProductCard({ product }: { product: Product }) {
  const name = getMetafieldValue(product.metadata?.name) || product.title
  const price = product.metadata?.price
  const mainImage = product.metadata?.main_image
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const featured = product.metadata?.featured
  const category = product.metadata?.category

  const statusColor = inventoryStatus?.toLowerCase().includes('out')
    ? 'bg-red-100 text-red-700'
    : inventoryStatus?.toLowerCase().includes('low')
    ? 'bg-yellow-100 text-yellow-700'
    : 'bg-green-100 text-green-700'

  return (
    <Link href={`/products/${product.slug}`} className="group">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          {mainImage ? (
            <img
              src={`${mainImage.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
              alt={name}
              width={400}
              height={400}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No Image
            </div>
          )}
          {featured && (
            <span className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
              Featured
            </span>
          )}
          {inventoryStatus && (
            <span className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full ${statusColor}`}>
              {inventoryStatus}
            </span>
          )}
        </div>
        <div className="p-4">
          {category && (
            <p className="text-xs text-brand-600 font-medium mb-1 uppercase tracking-wide">
              {getMetafieldValue(category.metadata?.name) || category.title}
            </p>
          )}
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-brand-600 transition-colors">
            {name}
          </h3>
          {price !== undefined && price !== null && (
            <p className="text-lg font-bold text-gray-900">
              ${typeof price === 'number' ? price.toFixed(2) : price}
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}