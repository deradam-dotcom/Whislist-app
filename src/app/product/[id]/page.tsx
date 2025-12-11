'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Star } from 'lucide-react';
import LoadingSpinner from '@/components/LoadingSpinner';
import WishlistButton from '@/components/WishlistButton';
import { useProduct } from '@/hooks/useProducts';
import useWishlistStore from '@/store/useWishlistStore';

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

const ProductPage = ({ params }: ProductPageProps) => {
  const { id } = use(params);
  const { product, isLoading, error } = useProduct(Number(id));
  const { items } = useWishlistStore();
  const isWishlisted = product ? items.some((item) => item.id === product.id) : false;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-red-600">{error || 'Product not found'}</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Products</span>
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-white p-8 shadow-lg">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-8"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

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

          <p className="mb-6 text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</p>

          <p className="mb-8 leading-relaxed text-gray-600">{product.description}</p>

          <div className="mt-auto flex items-center gap-4">
            <WishlistButton product={product} size="lg" />
            <span className="text-sm text-gray-500">
              {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
