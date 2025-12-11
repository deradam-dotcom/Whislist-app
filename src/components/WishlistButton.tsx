'use client';

import { Heart } from 'lucide-react';
import useWishlistStore from '@/store/useWishlistStore';
import Product from '@/types/product';

type WishlistButtonProps = {
  product: Product;
  size?: 'sm' | 'md' | 'lg';
};

const WishlistButton = ({ product, size = 'md' }: WishlistButtonProps) => {
  const { items, addItem, removeItem } = useWishlistStore();
  const isWishlisted = items.some((item) => item.id === product.id);

  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  };

  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isWishlisted) {
      removeItem(product.id);
    } else {
      addItem(product);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`${sizeClasses[size]} flex cursor-pointer items-center justify-center rounded-full bg-bg-card shadow-md transition-all duration-200 hover:scale-110 hover:shadow-lg`}
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <Heart
        className={`${iconSizes[size]} transition-colors duration-200 ${
          isWishlisted
            ? 'fill-accent-red text-accent-red'
            : 'text-text-light hover:text-accent-red-light'
        }`}
      />
    </button>
  );
};

export default WishlistButton;
