'use client';

import { Star } from 'lucide-react';
import useWishlistStore from '@/store/useWishlistStore';
import Product from '@/types/product';
import WishlistButton from './WishlistButton';

type ProductDetailsProps = {
  product: Product;
};

const ProductDetails = ({ product }: ProductDetailsProps) => {
  const { items } = useWishlistStore();
  const isWishlisted = items.some((item) => item.id === product.id);

  return (
    <div className="flex flex-col">
      <span className="mb-2 text-sm font-medium uppercase tracking-wide text-primary">
        {product.category}
      </span>
      <h1 className="mb-4 text-3xl font-bold text-text-primary">{product.title}</h1>

      <div className="mb-4 flex items-center gap-2">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < Math.round(product.rating.rate)
                  ? 'fill-accent-yellow text-accent-yellow'
                  : 'text-text-light'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-text-muted">
          {product.rating.rate} ({product.rating.count} reviews)
        </span>
      </div>

      <p className="mb-6 text-3xl font-bold text-text-primary">${product.price.toFixed(2)}</p>

      <p className="mb-8 leading-relaxed text-text-secondary">{product.description}</p>

      <div className="mt-auto flex items-center gap-4">
        <WishlistButton product={product} size="lg" />
        <span className="text-sm text-text-muted">
          {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </span>
      </div>
    </div>
  );
};

export default ProductDetails;
