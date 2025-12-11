import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

type EmptyStateProps = {
  title: string;
  description: string;
  linkHref?: string;
  linkText?: string;
};

const EmptyState = ({ title, description, linkHref, linkText }: EmptyStateProps) => {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
      <div className="mb-4 rounded-full bg-gray-100 p-6">
        <ShoppingBag className="h-12 w-12 text-gray-400" />
      </div>
      <h2 className="mb-2 text-xl font-semibold text-gray-900">{title}</h2>
      <p className="mb-6 max-w-md text-gray-500">{description}</p>
      {linkHref && linkText && (
        <Link
          href={linkHref}
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
        >
          {linkText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
