'use client'; // This directive tells Next.js this ships to the browser

import { useState } from 'react';

export default function AddToCart({ title }: { title: string }) {
  const [isAdding, setIsAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setIsAdding(true);
    // Simulate a network request to a cart API
    setTimeout(() => {
      setIsAdding(false);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }, 600);
  };

  return (
    <button 
      onClick={handleAdd}
      disabled={isAdding || added}
      className={`w-full py-3 px-4 rounded-md font-semibold text-sm transition-all duration-300 ${
        added 
          ? 'bg-emerald-500 text-white' 
          : 'bg-neutral-100 text-neutral-900 hover:bg-neutral-300 disabled:opacity-50'
      }`}
    >
      {isAdding ? 'Processing...' : added ? 'Added to Library' : `Add to Cart`}
    </button>
  );
}