import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function MyReviews() {
  const { user } = useAuth();

  // Mock data for eligible products and submitted reviews
  const eligibleProducts = [
    { id: 1, name: 'Amira Embroidered Linen Abaya', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKQUP0mS3fgYLgNb9MnhJYaqEmyt2ACGqF_xC5HUEwWU4r3xU0-tRdsb-IkSO2dw-OltJ6jyUMxKFnj3JcmDpWihCD6bED6pl8y3dUcF0WENL4ny-1eytJAq9vw0Msmxdjm5MmmdTX-bKZkUNZWtR5tPPUx2o_xZF1cZL5rn_Lr_obZPT50wDv-KnE9CDxdEcYpQJokAj7pfCunnhlQIsBjzTqfjXKoBu5nZeLZ_9A', orderId: 'ORD-78901' }
  ];

  const submittedReviews = [
    { id: 10, productName: 'Terra Fluid Co-ord Set', rating: 5, comment: 'Absolutely beautiful fabric and perfect fit!', date: '2026-11-20' }
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-[#3E3027]">My Reviews</h1>

      <section>
        <h2 className="text-lg font-semibold mb-4 text-[#3E3027]">Products Eligible for Review</h2>
        {eligibleProducts.map(product => (
            <div key={product.id} className="flex gap-4 border border-[#E8DCCF] p-4 rounded-lg items-center">
                <img src={product.image} className="w-16 h-16 object-cover rounded" alt={product.name} />
                <div className="flex-1">
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-[#7A6A5E]">Order: {product.orderId}</p>
                </div>
                <button className="bg-[#8B5037] text-white px-4 py-2 rounded-lg text-xs font-semibold">Write Review</button>
            </div>
        ))}
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-4 text-[#3E3027]">Submitted Reviews</h2>
        {submittedReviews.map(review => (
            <div key={review.id} className="border border-[#E8DCCF] p-4 rounded-lg">
                <p className="font-semibold">{review.productName}</p>
                <p className="text-sm text-[#7A6A5E]">Rating: {review.rating}/5</p>
                <p className="text-sm mt-1">{review.comment}</p>
            </div>
        ))}
      </section>
    </div>
  );
}
