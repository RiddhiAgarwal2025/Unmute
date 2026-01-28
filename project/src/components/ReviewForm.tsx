import React, { useState } from 'react';

interface ReviewFormProps {
  profileName: string;
  onSubmit: (review: { rating: number; thoughts: string }) => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ profileName, onSubmit }) => {
  const [rating, setRating] = useState<number>(0);
  const [thoughts, setThoughts] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || thoughts.trim() === '') {
      setError('Please provide a rating and your thoughts.');
      return;
    }
    setError('');
    onSubmit({ rating, thoughts });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <form onSubmit={handleSubmit} className="bg-gray-900 p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-4">Session Review</h2>
        <p className="text-gray-300 mb-4">Please rate your session with <span className="font-semibold">{profileName}</span> and share your thoughts.</p>
        <div className="mb-4">
          <label className="block text-gray-400 mb-2">Rating</label>
          <div className="flex gap-2">
            {[1,2,3,4,5].map(star => (
              <button
                type="button"
                key={star}
                className={`text-2xl ${star <= rating ? 'text-yellow-400' : 'text-gray-600'}`}
                onClick={() => setRating(star)}
                aria-label={`Rate ${star}`}
              >
                ★
              </button>
            ))}
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-gray-400 mb-2">Your Thoughts</label>
          <textarea
            className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none"
            rows={4}
            value={thoughts}
            onChange={e => setThoughts(e.target.value)}
            required
          />
        </div>
        {error && <p className="text-red-400 mb-2">{error}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-300"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
