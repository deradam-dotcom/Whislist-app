'use client';

import useWishlistStore from '@/store/useWishlistStore';
import { cn } from '@/lib/utils';

const WishlistBadge = () => {
  const { items } = useWishlistStore();
  const count = items.length;

  if (count === 0) {
    return null;
  }

  return (
    <span
      className={cn(
        'absolute -right-6 -top-2 flex items-center justify-center rounded-full bg-accent-red text-xs font-semibold text-white',
        count > 99 ? 'h-6 w-6' : 'h-5 w-5'
      )}
    >
      {count > 99 ? '99+' : count}
    </span>
  );
};

export default WishlistBadge;
