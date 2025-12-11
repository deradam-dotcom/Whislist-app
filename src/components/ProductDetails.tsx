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
      <span className="mb-2 text-sm font-medium uppercase tracking-wide text-blue-600">
        {product.category}
      </span>
      <h1 className="mb-4 text-3xl font-bold text-black">{product.title}</h1>

      <div className="mb-4 flex items-center gap-2">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < Math.round(product.rating.rate)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <span className="text-sm text-gray-500">
          {product.rating.rate} ({product.rating.count} reviews)
        </span>
      </div>

      <p className="mb-6 text-3xl font-bold text-black">${product.price.toFixed(2)}</p>

      <p className="mb-8 leading-relaxed text-gray-600">{product.description}</p>

      <div className="mt-auto flex items-center gap-4">
        <WishlistButton product={product} size="lg" />
        <span className="text-sm text-gray-500">
          {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </span>
      </div>
    </div>
  );
};

export default ProductDetails;
