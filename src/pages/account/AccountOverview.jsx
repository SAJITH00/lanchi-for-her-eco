import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useRecentlyViewed } from '../../hooks/useRecentlyViewed';
import { useApp } from '../../context/AppContext';
import ActiveOrderCard from '../../components/account/ActiveOrderCard';

export default function AccountOverview() {
  const { user } = useAuth();
  const { recentlyViewed } = useRecentlyViewed();
  const { products } = useApp();

  const recentProducts = recentlyViewed
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  // Mock Active Orders
  const activeOrders = [
    {
      id: 'ORD-78901',
      date: '2026-12-03',
      status: 'Shipped',
      total: 1849,
      products: [{ name: 'Amira Embroidered Linen Abaya', image: products[0]?.image, size: 'M', color: 'Terracotta', quantity: 1, price: 1849 }]
    },
    // Add more orders as needed
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="bg-[#F5EDE5] p-6 rounded-xl">
        <h2 className="text-xl font-semibold text-[#8B5037]">Welcome back, {user?.name || 'Customer'}</h2>
        <p className="text-sm text-[#53433E] mt-1">We're glad to see you at the atelier.</p>
      </div>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-[#3E3027] mb-4">Recently Viewed</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recentProducts.map(product => (
              <Link key={product.id} to={`/product`} className="border border-[#EDE5DD] rounded-lg p-3 hover:shadow-sm transition">
                <img src={product.image} alt={product.name} className="w-full aspect-square object-cover rounded-md mb-3" />
                <p className="font-medium text-sm text-[#3E3027] truncate">{product.name}</p>
                <p className="text-[#8B5037] font-semibold">₹{product.price}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Active Orders */}
      <section>
        <h3 className="text-lg font-semibold text-[#3E3027] mb-4">Active Orders</h3>
        {activeOrders.length > 0 ? (
          <div className="space-y-4">
            {activeOrders.map(order => (
              <ActiveOrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#7A6A5E]">No active orders at the moment.</p>
        )}
      </section>
    </div>
  );
}