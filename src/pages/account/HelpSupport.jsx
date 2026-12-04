import React from 'react';

export default function HelpSupport() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#3E3027]">Help & Support</h1>
      <p className="text-sm text-[#53433E]">For immediate assistance, please contact us on WhatsApp.</p>

      <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#25D366] text-white px-6 py-3 rounded-lg font-semibold text-sm">
        Contact on WhatsApp
      </a>

      <div className="space-y-4 mt-8">
        <h3 className="font-semibold text-[#3E3027]">Frequently Asked Questions</h3>
        <p className="text-sm text-[#7A6A5E]">Need help with orders, returns, or policies? Check our FAQ or reach out to our support team.</p>
      </div>
    </div>
  );
}
