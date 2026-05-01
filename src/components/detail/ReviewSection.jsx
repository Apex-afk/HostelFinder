import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import StarRating from "../ui/StarRating";
import { SAMPLE_REVIEWS } from "../../utils/constants";
import { MessageSquare, Send } from "lucide-react";

export default function ReviewSection({ listingId }) {
  const { currentUser } = useAuth();
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [reviews, setReviews] = useState(
    SAMPLE_REVIEWS.filter((r) => r.listingId === listingId)
  );

  function handleSubmitReview(e) {
    e.preventDefault();
    if (!newRating || !newComment.trim()) return;

    const review = {
      id: `rev-${Date.now()}`,
      listingId,
      userId: currentUser?.uid || "anonymous",
      userName: currentUser?.displayName || "Anonymous User",
      rating: newRating,
      comment: newComment.trim(),
      createdAt: new Date(),
    };

    setReviews((prev) => [review, ...prev]);
    setNewRating(0);
    setNewComment("");
  }

  function formatDate(date) {
    const d = date?.toDate ? date.toDate() : new Date(date);
    return d.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <MessageSquare className="w-5 h-5 text-primary-500" />
        Reviews ({reviews.length})
      </h3>

      {/* Add review form */}
      {currentUser ? (
        <form onSubmit={handleSubmitReview} className="card p-5 mb-6">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
            Write a Review
          </h4>
          <div className="mb-3">
            <StarRating rating={newRating} onRate={setNewRating} interactive size="lg" />
          </div>
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Share your experience..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="input-field flex-1"
              id="review-input"
            />
            <button
              type="submit"
              disabled={!newRating || !newComment.trim()}
              className="btn-primary !px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              id="submit-review-btn"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      ) : (
        <div className="card p-5 mb-6 text-center">
          <p className="text-sm text-gray-500 dark:text-dark-400">
            Please <a href="/login" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">login</a> to write a review.
          </p>
        </div>
      )}

      {/* Reviews list */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-center text-gray-400 dark:text-dark-500 py-8">
            No reviews yet. Be the first to review!
          </p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="card p-5">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 
                                  flex items-center justify-center">
                    <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                      {review.userName?.charAt(0)?.toUpperCase() || "?"}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {review.userName}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-dark-500">
                      {formatDate(review.createdAt)}
                    </p>
                  </div>
                </div>
                <StarRating rating={review.rating} size="sm" />
              </div>
              <p className="text-sm text-gray-600 dark:text-dark-300 leading-relaxed ml-[52px]">
                {review.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
