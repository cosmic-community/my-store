import { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ReviewCard({ review, showProduct = false }: { review: Review; showProduct?: boolean }) {
  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous'
  const ratingRaw = review.metadata?.rating
  const rating = typeof ratingRaw === 'number' 
    ? ratingRaw 
    : parseInt(getMetafieldValue(ratingRaw)) || 0
  const title = getMetafieldValue(review.metadata?.review_title)
  const text = getMetafieldValue(review.metadata?.review_text)
  const verified = review.metadata?.verified_purchase
  const product = review.metadata?.product

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-gray-900">{reviewerName}</span>
            {verified && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                ✓ Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-0.5 text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
      {title && <h4 className="font-semibold text-gray-900 mb-2">{title}</h4>}
      {text && <p className="text-gray-700 leading-relaxed">{text}</p>}
      {showProduct && product && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <a href={`/products/${product.slug}`} className="text-sm text-brand-600 hover:text-brand-700 font-medium">
            Review for: {getMetafieldValue(product.metadata?.name) || product.title} →
          </a>
        </div>
      )}
    </div>
  )
}