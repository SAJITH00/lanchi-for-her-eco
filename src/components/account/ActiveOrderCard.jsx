
import React from 'react';
import { Link } from 'react-router-dom';
import './ActiveOrderCard.css';

const TRACKING_STAGES = [
  {
    key: 'Placed',
    label: 'Order Placed',
    description: 'Your order has been placed successfully.'
  },
  {
    key: 'Confirmed',
    label: 'Confirmed',
    description: 'Your order has been confirmed by LANCHI.'
  },
  {
    key: 'Packed',
    label: 'Packed',
    description: 'Your products have been packed and are ready for shipping.'
  },
  {
    key: 'Shipped',
    label: 'Shipped',
    description: 'Your package has been handed over to our delivery partner.'
  },
  {
    key: 'Out for Delivery',
    label: 'Out for Delivery',
    description: 'Your package is on its way to your delivery address.'
  },
  {
    key: 'Delivered',
    label: 'Delivered',
    description: 'Your order has been delivered successfully.'
  }
];

export default function ActiveOrderCard({ order }) {
  const currentStageIndex = TRACKING_STAGES.findIndex(
    stage => stage.key === order.status
  );

  const currentStage = TRACKING_STAGES[currentStageIndex];

  const product = order.products?.[0];

  const statusDate = Array.isArray(order.updates)
    ? order.updates.find(
      update => update.status === order.status
    )?.date
    : null;

  const estimatedDelivery = order.estimatedDelivery
    ? new Date(order.estimatedDelivery)
    : null;

  const isCancelled = order.status === 'Cancelled';

  return (
    <div className="lanchi-order-card border border-[#EDE5DD] rounded-xl p-4 mb-4">

      {/* Order Header */}
      <div className="flex justify-between items-center gap-2 mb-4 flex-wrap">
        <span className="font-semibold text-sm">
          Order #{order.id}
        </span>

        <span className="text-xs text-[#8B5037] font-semibold">
          {order.status}
        </span>
      </div>

      {/* Product Details */}
      <div className="flex gap-4 items-center mb-6">
        <img
          src={product?.image || '/placeholder-image.png'}
          alt={product?.name || 'Product'}
          className="w-16 h-16 shrink-0 object-cover rounded-lg"
        />

        <div className="min-w-0">
          <p className="text-sm font-medium break-words">
            {product?.name || 'Product'}
          </p>

          <p className="text-xs text-[#7A6A5E]">
            Size: {product?.size} | Color: {product?.color} |
            Qty: {product?.quantity}
          </p>
        </div>
      </div>

      {/* Order Tracking */}
      {!isCancelled && currentStageIndex >= 0 && (
        <div className="lanchi-simple-tracking">

          <ol
            className="lanchi-simple-stages"
            aria-label="Order tracking progress"
          >
            {TRACKING_STAGES.map((stage, index) => {
              const isCurrent = index === currentStageIndex;

              const isCompleted =
                index < currentStageIndex ||
                order.status === 'Delivered';

              const isReached = index <= currentStageIndex;

              return (
                <li
                  key={stage.key}
                  className={`lanchi-simple-stage ${isReached ? 'is-reached' : ''
                    } ${isCurrent ? 'is-current' : ''} ${index < currentStageIndex
                      ? 'has-completed-line'
                      : ''
                    }`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  <div className="lanchi-simple-circle">
                    {isCompleted ? (
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 12L10 17L19 7"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>

                  <span className="lanchi-simple-label">
                    {stage.label}
                  </span>
                </li>
              );
            })}
          </ol>

        </div>
      )}

      {/* Current Status Description */}
      <div className="lanchi-simple-description">
        {isCancelled
          ? 'This order has been cancelled.'
          : currentStage?.description ||
          'Tracking information is currently unavailable.'}
      </div>

      {/* Delivery Information */}
      <div className="text-center text-xs text-[#7A6A5E] space-y-1 mb-3">
        {statusDate && (
          <div>
            <span className="font-medium text-[#8B5037]">
              Last updated:
            </span>{' '}
            {statusDate}
          </div>
        )}

        {!isCancelled &&
          estimatedDelivery &&
          !Number.isNaN(estimatedDelivery.getTime()) && (
            <div>
              <span className="font-medium text-[#8B5037]">
                Estimated delivery:
              </span>{' '}
              {estimatedDelivery.toLocaleDateString('en-IN', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </div>
          )}
      </div>

      {/* Order Details Button */}
      <Link
        to={`/account/orders/${order.id}`}
        className="block w-full mt-4 text-center text-xs font-semibold text-[#8B5037] hover:text-[#68432F] transition"
      >
        View Order Details &rarr;
      </Link>

    </div>
  );
}
