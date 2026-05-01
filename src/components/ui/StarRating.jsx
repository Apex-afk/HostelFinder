import { useState } from "react";
import { Star } from "lucide-react";

/**
 * Interactive star rating component
 * @param {number} rating - Current rating value (1-5)
 * @param {function} onRate - Callback when a star is clicked (if interactive)
 * @param {boolean} interactive - Whether the stars are clickable
 * @param {string} size - Size variant: 'sm', 'md', 'lg'
 */
export default function StarRating({
  rating = 0,
  onRate,
  interactive = false,
  size = "md",
  showCount,
  count,
}) {
  const [hovered, setHovered] = useState(0);

  const sizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1">
      {stars.map((star) => {
        const filled = hovered ? star <= hovered : star <= Math.round(rating);
        return (
          <button
            key={star}
            type="button"
            disabled={!interactive}
            className={`${
              interactive ? "cursor-pointer hover:scale-110" : "cursor-default"
            } transition-transform duration-150`}
            onMouseEnter={() => interactive && setHovered(star)}
            onMouseLeave={() => interactive && setHovered(0)}
            onClick={() => interactive && onRate && onRate(star)}
            aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
          >
            <Star
              className={`${sizes[size]} ${
                filled
                  ? "fill-yellow-400 text-yellow-400"
                  : "fill-none text-gray-300 dark:text-dark-600"
              } transition-colors duration-150`}
            />
          </button>
        );
      })}
      {showCount && count !== undefined && (
        <span className="text-sm text-gray-500 dark:text-dark-400 ml-1">
          ({count})
        </span>
      )}
    </div>
  );
}
