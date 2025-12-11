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
          <Link
            key={product.id}
            href={`/product/${product.id}`}
            className="flex cursor-pointer items-center gap-4 rounded-xl bg-bg-card p-4 shadow-md transition-shadow hover:shadow-lg"
          >
            <div className="relative h-24 w-24 flex-shrink-0">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="rounded-lg object-contain p-2"
                sizes="96px"
              />
            </div>
            <div className="flex-grow">
              <h3 className="text-lg font-medium text-text-primary transition-colors group-hover:text-primary">
                {product.title}
              </h3>
              <p className="mt-1 text-sm text-text-muted">{product.category}</p>
              <p className="mt-1 text-lg font-bold text-text-primary">
                ${product.price.toFixed(2)}
              </p>
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                removeItem(product.id);
              }}
              className="flex h-10 w-10 cursor-pointer flex-shrink-0 items-center justify-center rounded-full text-text-light transition-colors hover:bg-error-bg hover:text-accent-red"
              aria-label="Remove from wishlist"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
