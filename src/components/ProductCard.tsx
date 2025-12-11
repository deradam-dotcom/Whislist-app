'use client';

import Image from 'next/image';
import Link from 'next/link';
import WishlistButton from '@/components/WishlistButton';
import Product from '@/types/product';

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-xl bg-bg-card shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative aspect-square overflow-hidden bg-bg-secondary p-4">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute right-3 top-3">
            <WishlistButton product={product} size="sm" />
          </div>
        </div>
        <div className="p-4">
          <h3 className="mb-2 line-clamp-2 h-10 text-sm font-medium text-text-primary transition-colors group-hover:text-primary">
            {product.title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-text-primary">${product.price.toFixed(2)}</span>
            <div className="flex items-center gap-1">
              <span className="text-accent-yellow">★</span>
              <span className="text-sm text-text-muted">{product.rating.rate}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
