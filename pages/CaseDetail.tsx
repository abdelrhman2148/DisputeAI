import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Case, CaseStatus, PaymentStatus } from '../types';
import { getCaseById, updateCase, simulatePayment } from '../services/mockBackend';
import { generateDefense } from '../services/geminiService';
import { ArrowLeft, Loader2, Lock, Download, CheckCircle, RefreshCw, AlertTriangle } from 'lucide-react';
import { jsPDF } from 'jspdf';

const CaseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [caseData, setCaseData] = useState<Case | null>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    const loadCase = async () => {
      if (!id) return;
      const data = await getCaseById(id);
      if (data) {
        setCaseData(data);
        // Auto-generate if it's a new draft
        if (data.status === CaseStatus.DRAFT && !data.generatedDefense) {
           handleGenerate(data);
        }
      }
      setLoading(false);
    };
    loadCase();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleGenerate = async (currentCase: Case) => {
    setGenerating(true);
    // Update status to generating
    const tempCase = await updateCase(currentCase.id, { status: CaseStatus.GENERATING });
    setCaseData(tempCase);

    try {
      const defenseText = await generateDefense(currentCase);
      const updatedCase = await updateCase(currentCase.id, {
        status: CaseStatus.READY,
        generatedDefense: defenseText
      });
      setCaseData(updatedCase);
    } catch (e) {
      console.error(e);
      await updateCase(currentCase.id, { status: CaseStatus.DRAFT });
    } finally {
      setGenerating(false);
    }
  };

  const handlePayment = async () => {
    if (!caseData) return;
    setProcessingPayment(true);
    await simulatePayment(caseData.id);
    const refreshed = await getCaseById(caseData.id);
    setCaseData(refreshed || null);
    setProcessingPayment(false);
    setShowPaymentModal(false);
  };

  const downloadPDF = () => {
    if (!caseData || !caseData.generatedDefense) return;

    const doc = new jsPDF();
    doc.setFont("helvetica", "normal");
    
    // Header
    doc.setFontSize(18);
    doc.text("Chargeback Rebuttal Evidence", 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Order: #${caseData.orderId}`, 20, 30);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 36);

    // Content - Simple split for MVP
    doc.setFontSize(10);
    const splitText = doc.splitTextToSize(caseData.generatedDefense, 170);
    doc.text(splitText, 20, 50);

    doc.save(`defense_${caseData.orderId}.pdf`);
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-600" size={32} /></div>;
  if (!caseData) return <div className="text-center py-20">Case not found</div>;

  const isLocked = caseData.paymentStatus === PaymentStatus.UNPAID;

  return (
    <div className="pb-20 relative">
      <div className="flex items-center justify-between mb-6">
        <Link to="/dashboard" className="flex items-center text-slate-500 hover:text-slate-800 transition-colors">
          <ArrowLeft size={18} className="mr-2" />
          Back to Dashboard
        </Link>
        <div className="flex space-x-3">
            {caseData.status === CaseStatus.READY && (
                <button 
                onClick={() => handleGenerate(caseData)}
                className="flex items-center text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                disabled={generating}
                >
                <RefreshCw size={16} className={`mr-2 ${generating ? 'animate-spin' : ''}`} />
                Regenerate AI
                </button>
            )}
            
            <button
                onClick={isLocked ? () => setShowPaymentModal(true) : downloadPDF}
                disabled={generating || caseData.status !== CaseStatus.READY}
                className={`flex items-center px-4 py-2 rounded-lg font-bold shadow-sm transition-all ${
                isLocked 
                    ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                } ${generating || caseData.status !== CaseStatus.READY ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {isLocked ? <Lock size={18} className="mr-2" /> : <Download size={18} className="mr-2" />}
                {isLocked ? 'Unlock PDF ($29)' : 'Download PDF'}
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Details */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4 border-b pb-2">Case Details</h2>
            <div className="space-y-4">
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-1">Customer</span>
                <div className="font-medium">{caseData.customerName}</div>
              </div>
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-1">Amount</span>
                <div className="font-medium">${caseData.amount.toFixed(2)}</div>
              </div>
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-1">Order ID</span>
                <div className="font-medium">#{caseData.orderId}</div>
              </div>
              <div>
                <span className="text-xs text-slate-500 uppercase tracking-wide font-semibold block mb-1">Reason Code</span>
                <div className="font-medium text-red-600 bg-red-50 p-2 rounded border border-red-100 text-sm">
                  {caseData.reasonCode}
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
             <div className="flex items-start space-x-3">
                <AlertTriangle className="text-blue-600 shrink-0 mt-1" size={20} />
                <div>
                    <h4 className="font-bold text-blue-900 text-sm mb-1">Expert Tip</h4>
                    <p className="text-blue-800 text-sm leading-relaxed">
                        For reason code <strong>{caseData.reasonCode}</strong>, banks require proof of delivery confirmation. Ensure you attach the carrier tracking PDF when submitting this to {caseData.processor}.
                    </p>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Generated Content */}
        <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[600px] flex flex-col relative overflow-hidden">
                <div className="p-4 bg-slate-100 border-b border-slate-200 flex justify-between items-center">
                    <span className="font-mono text-xs text-slate-500">GENERATED_DEFENSE_DRAFT_V1.md</span>
                    <div className="flex space-x-2">
                        <div className="h-3 w-3 rounded-full bg-red-400"></div>
                        <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                        <div className="h-3 w-3 rounded-full bg-green-400"></div>
                    </div>
                </div>
                
                <div className="p-8 flex-1 font-serif leading-relaxed text-slate-800 whitespace-pre-wrap relative">
                    {generating ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10">
                            <Loader2 className="animate-spin text-blue-600 mb-4" size={48} />
                            <p className="text-slate-500 font-medium">Analyze dispute rationale...</p>
                            <p className="text-slate-400 text-sm mt-2">Connecting to Gemini AI...</p>
                        </div>
                    ) : (
                        <>
                             {/* The Content */}
                             <div className={isLocked ? 'blur-sm select-none opacity-50 transition-all duration-500' : ''}>
                                {caseData.generatedDefense || "Defense generation failed. Try again."}
                             </div>

                             {/* Lock Overlay */}
                             {isLocked && !generating && (
                                <div className="absolute inset-0 flex items-center justify-center z-20">
                                    <div className="text-center p-8 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200 max-w-sm mx-4">
                                        <Lock size={48} className="text-amber-500 mx-auto mb-4" />
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Evidence Packet Locked</h3>
                                        <p className="text-slate-600 mb-6 text-sm">
                                            This defense letter is ready. Unlock the full unblurred PDF and text for a one-time fee.
                                        </p>
                                        <button 
                                            onClick={() => setShowPaymentModal(true)}
                                            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-lg shadow-lg transition-transform transform hover:scale-105"
                                        >
                                            Unlock Now ($29)
                                        </button>
                                        <p className="text-xs text-slate-400 mt-4">100% Secure Payment via Stripe (Simulated)</p>
                                    </div>
                                </div>
                             )}
                        </>
                    )}
                </div>
            </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900">Confirm Payment</h3>
                    <p className="text-slate-500 text-sm">Unlock defense for Order #{caseData.orderId}</p>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                        <span className="font-medium">Single Case License</span>
                        <span className="font-bold text-lg">$29.00</span>
                    </div>
                    <div className="text-xs text-slate-500 text-center">
                        This is a simulation. No actual money will be charged.
                    </div>
                </div>
                <div className="p-6 bg-slate-50 border-t border-slate-100 flex space-x-3">
                    <button 
                        onClick={() => setShowPaymentModal(false)}
                        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-white transition-colors"
                        disabled={processingPayment}
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handlePayment}
                        disabled={processingPayment}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-bold shadow-md transition-all flex justify-center items-center"
                    >
                        {processingPayment ? <Loader2 className="animate-spin" size={20} /> : 'Pay $29.00'}
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default CaseDetail;
