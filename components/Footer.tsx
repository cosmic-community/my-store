export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
              <span>🛍️</span> My Store
            </h3>
            <p className="text-gray-400">
              Quality products, exceptional service. Your favorite online shop.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              <li><a href="/products" className="hover:text-white transition-colors">All Products</a></li>
              <li><a href="/categories" className="hover:text-white transition-colors">Categories</a></li>
              <li><a href="/reviews" className="hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">About</h4>
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} My Store. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}