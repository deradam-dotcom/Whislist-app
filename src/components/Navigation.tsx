'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, ShoppingBag } from 'lucide-react';
import useWishlistStore from '@/store/useWishlistStore';

const Navigation = () => {
  const pathname = usePathname();
  const { items } = useWishlistStore();
  const wishlistCount = items.length;

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200/50 bg-gray-100/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <ShoppingBag className="h-6 w-6 text-blue-600" />
            <span>Wishlist App</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Products
            </Link>
            <Link
              href="/wishlist"
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                isActive('/wishlist') ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Heart className={`h-4 w-4 ${isActive('/wishlist') ? 'fill-blue-600' : ''}`} />
              <span>Wishlist</span>
              {wishlistCount > 0 && (
                <span className="ml-1 rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
