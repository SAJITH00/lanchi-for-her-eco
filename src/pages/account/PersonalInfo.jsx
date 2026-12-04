import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';

export default function PersonalInfo() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useApp();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    gender: user?.gender || '',
    email: user?.email || '',
    mobile: user?.mobile || '',
    dob: user?.dob || ''
  });

  const calculateAge = (dob) => {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.email.includes('@')) {
        showToast('Invalid email', 'error');
        return;
    }
    updateProfile(formData);
    showToast('Profile updated successfully', 'success');
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6 text-[#3E3027]">Personal Information</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[#3E3027]">Full Name</label>
          <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full mt-1 p-2 border border-[#E8DCCF] rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#3E3027]">Gender</label>
          <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full mt-1 p-2 border border-[#E8DCCF] rounded-lg">
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#3E3027]">Email</label>
          <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full mt-1 p-2 border border-[#E8DCCF] rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#3E3027]">Mobile Number</label>
          <input type="tel" value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value})} className="w-full mt-1 p-2 border border-[#E8DCCF] rounded-lg" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#3E3027]">Date of Birth</label>
          <input type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} className="w-full mt-1 p-2 border border-[#E8DCCF] rounded-lg" />
          {formData.dob && <p className="text-xs text-[#7A6A5E] mt-1">Calculated Age: {calculateAge(formData.dob)}</p>}
        </div>
        <button type="submit" className="w-full bg-[#8B5037] text-white p-3 rounded-lg font-semibold hover:bg-[#68432F] transition">Save Changes</button>
      </form>
    </div>
  );
}
