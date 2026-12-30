import React from 'react';

interface StarRatingProps {
  rating?: number;
  count?: number;
  size?: number;
  className?: string;
}

export function StarRating({
  rating = 5,
  count,
  size = 13,
  className = '',
}: StarRatingProps) {
  return (
    <div
      className={`inline-flex items-center gap-[3px] ${className}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill={idx < rating ? '#ff9c05' : '#e5e5e5'}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M12 2.25l2.91 5.9 6.51.95-4.71 4.59 1.11 6.48L12 17.11l-5.82 3.06 1.11-6.48L2.58 9.1l6.51-.95L12 2.25z" />
        </svg>
      ))}
      {typeof count === 'number' && (
        <span className="ml-1 text-[13px] text-[#666666]">({count})</span>
      )}
    </div>
  );
}
