import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function DeliveryAddress() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useApp();

  const [address, setAddress] = useState(user?.address || {
    fullName: '',
    mobile: '',
    house: '',
    street: '',
    city: '',
    pincode: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(address.pincode)) {
        showToast('Invalid Pincode', 'error');
        return;
    }
    updateProfile({ address });
    showToast('Address saved', 'success');
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6 text-[#3E3027]">Delivery Address</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input placeholder="Full Name" value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})} className="w-full p-2 border border-[#E8DCCF] rounded-lg" />
        <input placeholder="Mobile Number" value={address.mobile} onChange={e => setAddress({...address, mobile: e.target.value})} className="w-full p-2 border border-[#E8DCCF] rounded-lg" />
        <input placeholder="House/Flat No." value={address.house} onChange={e => setAddress({...address, house: e.target.value})} className="w-full p-2 border border-[#E8DCCF] rounded-lg" />
        <input placeholder="Street/Area" value={address.street} onChange={e => setAddress({...address, street: e.target.value})} className="w-full p-2 border border-[#E8DCCF] rounded-lg" />
        <input placeholder="City" value={address.city} onChange={e => setAddress({...address, city: e.target.value})} className="w-full p-2 border border-[#E8DCCF] rounded-lg" />
        <input placeholder="Pincode" value={address.pincode} onChange={e => setAddress({...address, pincode: e.target.value})} className="w-full p-2 border border-[#E8DCCF] rounded-lg" />

        <button type="submit" className="w-full bg-[#8B5037] text-white p-3 rounded-lg font-semibold hover:bg-[#68432F] transition">Save Address</button>
      </form>
    </div>
  );
}
