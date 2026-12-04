import React from 'react';
import { useParams } from 'react-router-dom';

export default function OrderDetails() {
  const { orderId } = useParams();
  return <div><h1 className="text-2xl font-bold mb-4">Order Details</h1><p>Order ID: {orderId}</p></div>;
}
