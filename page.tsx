"use client";
import React, { useState } from 'react';
import { Shield, Upload, FileText, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

export default function Home() {
  const [claimData, setClaimData] = useState({ patientId: '', cptCode: '', icdCode: '' });
  const [result, setResult] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setResult(null);
    
    // Simulate API call and scanning logic
    setTimeout(() => {
      setIsScanning(false);
      
      const errors = [];
      const warnings = [];

      if (!claimData.patientId) {
        errors.push("Patient ID is missing.");
      } else if (claimData.patientId.length < 5) {
        errors.push("Invalid Patient ID format.");
      }

      if (!claimData.cptCode) {
        errors.push("CPT Code (Procedure) is missing.");
      }

      if (!claimData.icdCode) {
        errors.push("ICD-10 Code (Diagnosis) is missing.");
      }

      // Mock specific logic
      if (claimData.cptCode === '99214' && claimData.icdCode === 'J00') {
         warnings.push("High complexity visit (99214) may require more documentation for common cold (J00).");
      }

      if (errors.length > 0) {
        setResult({ status: 'rejected', errors, warnings });
      } else if (warnings.length > 0) {
        setResult({ status: 'warning', errors, warnings });
      } else {
        setResult({ status: 'approved', errors: [], warnings: [] });
      }

    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">ClaimGuard AI</h1>
          </div>
          <nav>
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
              Beta Access
            </span>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Stop Claim Denials Before They Happen
          </h2>
          <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
            Our AI scrubs your medical claims instantly, catching errors that cause rejections. Save time, get paid faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Input Section */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold">Enter Claim Details</h3>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Patient ID / Policy Number</label>
                <input 
                  type="text" 
                  value={claimData.patientId}
                  onChange={e => setClaimData({...claimData, patientId: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g. ABC123456789"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CPT Code (Procedure)</label>
                <input 
                  type="text" 
                  value={claimData.cptCode}
                  onChange={e => setClaimData({...claimData, cptCode: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g. 99214"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ICD-10 Code (Diagnosis)</label>
                <input 
                  type="text" 
                  value={claimData.icdCode}
                  onChange={e => setClaimData({...claimData, icdCode: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g. J00"
                />
              </div>

              <button 
                onClick={handleScan}
                disabled={isScanning}
                className="w-full mt-4 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 flex justify-center items-center gap-2 transition-all"
              >
                {isScanning ? (
                  <>
                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Scanning Claim...
                  </>
                ) : (
                  <>
                    <Shield className="h-5 w-5" />
                    Run AI Scrub
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-gray-100 rounded-2xl border border-gray-200 p-8 flex flex-col justify-center min-h-[400px]">
            {!result && !isScanning && (
              <div className="text-center text-gray-500">
                <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p>Enter claim details and run scrub to see results.</p>
              </div>
            )}

            {isScanning && (
              <div className="text-center">
                <div className="inline-block animate-bounce p-4 bg-blue-100 rounded-full mb-4">
                  <Shield className="h-8 w-8 text-blue-600" />
                </div>
                <p className="text-blue-600 font-medium animate-pulse">AI is analyzing medical codes...</p>
              </div>
            )}

            {result && !isScanning && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                
                {result.status === 'rejected' && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 text-red-700 mb-4">
                      <XCircle className="h-8 w-8" />
                      <h3 className="text-2xl font-bold">High Risk of Denial</h3>
                    </div>
                    <p className="text-red-600 mb-4 font-medium">Please fix the following errors before submission:</p>
                    <ul className="space-y-2">
                      {result.errors.map((err: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-red-700">
                          <span className="mt-1 bg-red-200 p-0.5 rounded-full"><XCircle className="h-3 w-3" /></span>
                          {err}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.status === 'warning' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 text-yellow-700 mb-4">
                      <AlertTriangle className="h-8 w-8" />
                      <h3 className="text-2xl font-bold">Review Required</h3>
                    </div>
                    <ul className="space-y-2">
                      {result.warnings.map((warn: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-yellow-700">
                           <span className="mt-1"><AlertTriangle className="h-4 w-4" /></span>
                          {warn}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.status === 'approved' && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                    <div className="flex items-center gap-3 text-green-700 mb-2">
                      <CheckCircle className="h-8 w-8" />
                      <h3 className="text-2xl font-bold">Claim is Clean!</h3>
                    </div>
                    <p className="text-green-600 font-medium">No errors detected. Ready for submission.</p>
                  </div>
                )}

              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center mt-auto">
        <p>© 2024 ClaimGuard AI. All rights reserved.</p>
        <p className="text-sm mt-2">Built for Medical Practices to reduce denial rates and accelerate revenue.</p>
      </footer>
    </div>
  );
}
