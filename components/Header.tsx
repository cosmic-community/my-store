import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container-custom flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🛍️</span>
          <span className="text-xl font-bold text-gray-900">My Store</span>
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-gray-700 hover:text-brand-600 transition-colors font-medium">
            Home
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-brand-600 transition-colors font-medium">
            Products
          </Link>
          <Link href="/categories" className="text-gray-700 hover:text-brand-600 transition-colors font-medium">
            Categories
          </Link>
          <Link href="/reviews" className="text-gray-700 hover:text-brand-600 transition-colors font-medium">
            Reviews
          </Link>
        </nav>
      </div>
    </header>
  )
}