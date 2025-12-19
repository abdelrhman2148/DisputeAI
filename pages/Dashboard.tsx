import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, FileText, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Case, CaseStatus, PaymentStatus } from '../types';
import { getCases } from '../services/mockBackend';

const Dashboard: React.FC = () => {
  const [cases, setCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCases = async () => {
      const data = await getCases();
      setCases(data);
      setLoading(false);
    };
    fetchCases();
  }, []);

  const getStatusBadge = (status: CaseStatus) => {
    const styles = {
      [CaseStatus.DRAFT]: 'bg-slate-100 text-slate-600',
      [CaseStatus.GENERATING]: 'bg-yellow-100 text-yellow-700',
      [CaseStatus.READY]: 'bg-blue-100 text-blue-700',
      [CaseStatus.SUBMITTED]: 'bg-green-100 text-green-700',
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Disputes</h1>
          <p className="text-slate-500 mt-1">Manage and defend your chargebacks.</p>
        </div>
        <Link 
          to="/new-case" 
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Plus size={18} />
          <span>New Case</span>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading cases...</div>
      ) : cases.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-16 text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
            <FileText size={32} />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">No disputes found</h3>
          <p className="text-slate-500 mb-6 max-w-sm mx-auto">
            You don't have any active chargeback cases. Create one to start winning back revenue.
          </p>
          <Link 
            to="/new-case" 
            className="inline-flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg font-medium transition-colors"
          >
            <Plus size={18} />
            <span>Create First Case</span>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold">
                  <th className="px-6 py-4">Case Details</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cases.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="ml-0">
                          <div className="text-sm font-medium text-slate-900">{c.customerName}</div>
                          <div className="text-sm text-slate-500">Order #{c.orderId} • {new Date(c.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      ${c.amount.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(c.status)}
                    </td>
                     <td className="px-6 py-4">
                      {c.paymentStatus === PaymentStatus.PAID ? (
                        <div className="flex items-center text-green-600 text-xs font-semibold">
                          <CheckCircle2 size={14} className="mr-1" />
                          PAID
                        </div>
                      ) : (
                        <div className="flex items-center text-slate-400 text-xs font-semibold">
                          <AlertCircle size={14} className="mr-1" />
                          UNPAID
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        to={`/case/${c.id}`} 
                        className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800"
                      >
                        View
                        <ChevronRight size={16} className="ml-1" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
