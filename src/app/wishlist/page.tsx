'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import EmptyState from '@/components/EmptyState';
import useWishlistStore from '@/store/useWishlistStore';

const WishlistPage = () => {
  const { items, removeItem } = useWishlistStore();

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        description="Start adding products you love to your wishlist and they will appear here."
        linkHref="/"
        linkText="Browse Products"
      />
    );
  }

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold text-text-primary">My Wishlist</h1>
      <div className="space-y-4">
        {items.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-4 rounded-xl bg-bg-card p-4 shadow-md transition-shadow hover:shadow-lg"
          >
            <Link href={`/product/${product.id}`} className="relative h-24 w-24 flex-shrink-0">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="rounded-lg object-contain p-2"
                sizes="96px"
              />
            </Link>
            <div className="flex-grow">
              <Link
                href={`/product/${product.id}`}
                className="text-lg font-medium text-text-primary transition-colors hover:text-primary"
              >
                {product.title}
              </Link>
              <p className="mt-1 text-sm text-text-muted">{product.category}</p>
              <p className="mt-1 text-lg font-bold text-text-primary">
                ${product.price.toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => removeItem(product.id)}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-text-light transition-colors hover:bg-error-bg hover:text-accent-red"
              aria-label="Remove from wishlist"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
