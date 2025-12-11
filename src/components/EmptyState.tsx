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
      <div className="mb-4 rounded-full bg-bg-secondary p-6">
        <ShoppingBag className="h-12 w-12 text-text-light" />
      </div>
      <h2 className="mb-2 text-xl font-semibold text-text-primary">{title}</h2>
      <p className="mb-6 max-w-md text-text-muted">{description}</p>
      {linkHref && linkText && (
        <Link
          href={linkHref}
          className="rounded-lg bg-primary px-6 py-3 font-medium text-white transition-colors hover:bg-primary-hover"
        >
          {linkText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
