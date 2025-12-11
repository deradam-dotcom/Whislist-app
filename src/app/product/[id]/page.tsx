'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import LoadingSpinner from '@/components/LoadingSpinner';
import ProductDetails from '@/components/ProductDetails';
import { useProduct } from '@/hooks/useProducts';

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

const ProductPage = ({ params }: ProductPageProps) => {
  const { id } = use(params);
  const { product, isLoading, error } = useProduct(Number(id));

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !product) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-error">{error || 'Product not found'}</p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-white hover:bg-primary-hover"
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
        className="mb-8 inline-flex items-center gap-2 text-text-secondary transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Products</span>
      </Link>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-bg-card p-8 shadow-lg">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-8"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>
        <ProductDetails product={product} />
      </div>
    </div>
  );
};

export default ProductPage;
