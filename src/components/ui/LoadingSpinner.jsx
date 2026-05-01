import { Loader2 } from "lucide-react";

/**
 * Reusable loading spinner component
 */
export default function LoadingSpinner({ size = "md", className = "" }) {
  const sizes = {
    sm: "w-5 h-5",
    md: "w-8 h-8",
    lg: "w-12 h-12",
    xl: "w-16 h-16",
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Loader2
        className={`${sizes[size]} text-primary-600 dark:text-primary-400 animate-spin`}
      />
    </div>
  );
}
