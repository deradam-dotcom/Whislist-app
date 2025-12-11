'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, ShoppingBag } from 'lucide-react';
import WishlistBadge from '../WishlistBadge';

const Navbar = () => {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg-primary shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-text-primary">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <span>Wishlist App</span>
          </Link>

          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                isActive('/') ? 'text-primary' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Products
            </Link>
            <Link
              href="/wishlist"
              className={`relative flex items-center gap-1 text-sm font-medium transition-colors ${
                isActive('/wishlist')
                  ? 'text-primary'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Heart className={`h-4 w-4 ${isActive('/wishlist') ? 'fill-primary' : ''}`} />
              <span>Wishlist</span>
              <WishlistBadge />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
