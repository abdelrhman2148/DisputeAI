import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, FileText, Lock, CheckCircle } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="text-blue-600" size={32} />
          <span className="text-2xl font-bold tracking-tight">DisputeAI</span>
        </div>
        <div className="space-x-4">
          <Link to="/dashboard" className="text-slate-600 hover:text-slate-900 font-medium">Login</Link>
          <Link to="/dashboard" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-all">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <header className="max-w-5xl mx-auto px-4 pt-20 pb-32 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-slate-900 leading-tight">
          Win chargebacks <br/><span className="text-blue-600">without the headache.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Generate bank-ready dispute letters in seconds using advanced AI. 
          Stop losing revenue to friendly fraud and operational inefficiency.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Link to="/dashboard" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transition-all">
            Start Winning Disputes
          </Link>
          <a href="#how-it-works" className="w-full sm:w-auto text-slate-600 hover:text-slate-900 px-8 py-4 font-medium">
            How it works
          </a>
        </div>
        <div className="mt-12 flex justify-center space-x-8 text-slate-400 text-sm font-medium uppercase tracking-wider">
          <span>Works with Stripe</span>
          <span>•</span>
          <span>Shopify</span>
          <span>•</span>
          <span>PayPal</span>
        </div>
      </header>

      {/* Features */}
      <section id="how-it-works" className="bg-white py-24 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">The new standard for dispute resolution</h2>
            <p className="text-slate-600">Built for merchants who value their time and revenue.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Generation</h3>
              <p className="text-slate-600">Paste your order details and let our Gemini-powered AI write a comprehensive rebuttal letter in seconds.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 text-purple-600">
                <FileText size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Bank-Ready PDFs</h3>
              <p className="text-slate-600">We format everything into professional PDFs that banks expect, including evidence tables and timestamps.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 text-emerald-600">
                <Lock size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Pay Per Win</h3>
              <p className="text-slate-600">No massive monthly retainers. Pay a small fee per generated defense, or subscribe for volume.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Simple, transparent pricing.</h2>
            <div className="flex flex-col md:flex-row justify-center gap-6 mb-10">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 w-full md:w-64">
                <h4 className="text-lg font-medium text-slate-300 mb-2">Pay-as-you-go</h4>
                <div className="text-4xl font-bold mb-2">$29</div>
                <div className="text-sm text-slate-400">per case</div>
                <ul className="text-left mt-6 space-y-3 text-sm text-slate-300">
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-blue-400"/> Full PDF Generation</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-blue-400"/> AI Rebuttal</li>
                </ul>
              </div>
               <div className="bg-blue-600 p-6 rounded-2xl border border-blue-500 w-full md:w-64 shadow-2xl transform md:-translate-y-4">
                 <div className="absolute top-0 right-0 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
                <h4 className="text-lg font-medium text-blue-100 mb-2">Pro Monthly</h4>
                <div className="text-4xl font-bold mb-2">$99</div>
                <div className="text-sm text-blue-200">per month</div>
                <ul className="text-left mt-6 space-y-3 text-sm text-blue-100">
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-white"/> Up to 10 cases</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-2 text-white"/> Priority Generation</li>
                </ul>
              </div>
            </div>
            <Link to="/dashboard" className="inline-block bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors">
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500">
          <p>© {new Date().getFullYear()} DisputeAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
