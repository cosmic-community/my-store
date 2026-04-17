import { getAllReviews, getMetafieldValue } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'

export default async function ReviewsPage() {
  const reviews = await getAllReviews()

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
    <div className="py-12 md:py-16">
      <div className="container-custom">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">Customer Reviews</h1>
          <p className="text-gray-600 text-lg">
            {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'} from our customers
            {reviews.length > 0 && (
              <span className="ml-2">
                • Average rating: <span className="text-yellow-500 font-semibold">{avgRating.toFixed(1)} ★</span>
              </span>
            )}
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-xl">
            <p className="text-gray-600 text-lg">No reviews yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} showProduct />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}