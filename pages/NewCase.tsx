import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ReasonCode } from '../types';
import { createCase } from '../services/mockBackend';
import { ArrowLeft, Loader2 } from 'lucide-react';

const NewCase: React.FC = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    orderId: '',
    customerName: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    reasonCode: ReasonCode.FRAUD_10_4,
    processor: 'Stripe' as const,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const newCase = await createCase({
        orderId: formData.orderId,
        customerName: formData.customerName,
        amount: parseFloat(formData.amount),
        date: formData.date,
        reasonCode: formData.reasonCode,
        processor: formData.processor,
      });
      // Redirect to the case detail page immediately
      navigate(`/case/${newCase.id}`);
    } catch (error) {
      console.error(error);
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <button 
        onClick={() => navigate('/dashboard')}
        className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors"
      >
        <ArrowLeft size={18} className="mr-2" />
        Back to Dashboard
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-6">New Dispute Case</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Order ID</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                placeholder="#1001"
                value={formData.orderId}
                onChange={e => setFormData({...formData, orderId: e.target.value})}
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Transaction Date</label>
              <input 
                type="date" 
                required
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Customer Name</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="John Doe"
              value={formData.customerName}
              onChange={e => setFormData({...formData, customerName: e.target.value})}
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">Disputed Amount ($)</label>
            <input 
              type="number" 
              required
              step="0.01"
              min="0"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              placeholder="0.00"
              value={formData.amount}
              onChange={e => setFormData({...formData, amount: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Reason Code</label>
            <select 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
              value={formData.reasonCode}
              onChange={e => setFormData({...formData, reasonCode: e.target.value as ReasonCode})}
            >
              {Object.values(ReasonCode).map((code) => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>
            <p className="text-xs text-slate-500 mt-2">
              Select the reason code provided by the payment processor in the dispute notification.
            </p>
          </div>

           <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Processor</label>
             <div className="flex space-x-4">
                {['Stripe', 'Shopify', 'PayPal'].map(p => (
                  <label key={p} className="flex items-center space-x-2 cursor-pointer border p-3 rounded-lg flex-1 hover:bg-slate-50">
                    <input 
                      type="radio" 
                      name="processor"
                      value={p}
                      checked={formData.processor === p}
                      onChange={e => setFormData({...formData, processor: e.target.value as any})}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium">{p}</span>
                  </label>
                ))}
             </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-bold shadow-sm transition-all flex justify-center items-center"
            >
              {submitting ? (
                <>
                  <Loader2 className="animate-spin mr-2" /> Creating Case...
                </>
              ) : 'Create & Generate Defense'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewCase;
