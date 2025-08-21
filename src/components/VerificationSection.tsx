import React, { useState } from 'react';
import { Search, CheckCircle, AlertCircle, FileText, Calendar, User, Building } from 'lucide-react';

const VerificationSection: React.FC = () => {
  const [verificationId, setVerificationId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{
    valid: boolean;
    certificate?: {
      studentName: string;
      courseName: string;
      institution: string;
      issueDate: string;
      certificateId: string;
    };
  } | null>(null);

  const handleVerification = async () => {
    if (!verificationId.trim()) return;
    
    setIsVerifying(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (verificationId.toLowerCase().includes('demo') || verificationId.length > 10) {
      setVerificationResult({
        valid: true,
        certificate: {
          studentName: 'John Smith',
          courseName: 'Advanced Blockchain Development',
          institution: 'Tech University',
          issueDate: '2024-01-15',
          certificateId: verificationId
        }
      });
    } else {
      setVerificationResult({ valid: false });
    }
    
    setIsVerifying(false);
  };

  return (
    <section id="verification" className="py-20 px-6 sm:px-8 bg-gradient-to-br from-gray-900 to-blue-900 text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
          Verify Certificate
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Enter a certificate ID or scan QR code to instantly verify authenticity on the blockchain
        </p>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <input
                type="text"
                value={verificationId}
                onChange={(e) => setVerificationId(e.target.value)}
                placeholder="Enter certificate ID (try 'demo123')"
                className="w-full px-6 py-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition-all"
              />
              <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-300" />
            </div>
            <button
              onClick={handleVerification}
              disabled={isVerifying || !verificationId.trim()}
              className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
            >
              {isVerifying ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Verifying...</span>
                </>
              ) : (
                <span>Verify Certificate</span>
              )}
            </button>
          </div>

          {verificationResult && (
            <div className={`p-6 rounded-xl ${
              verificationResult.valid 
                ? 'bg-emerald-500/20 border border-emerald-500/30' 
                : 'bg-red-500/20 border border-red-500/30'
            }`}>
              <div className="flex items-center space-x-3 mb-4">
                {verificationResult.valid ? (
                  <CheckCircle className="h-6 w-6 text-emerald-400" />
                ) : (
                  <AlertCircle className="h-6 w-6 text-red-400" />
                )}
                <span className={`text-lg font-semibold ${
                  verificationResult.valid ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  {verificationResult.valid ? 'Certificate Verified' : 'Certificate Not Found'}
                </span>
              </div>

              {verificationResult.valid && verificationResult.certificate && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="flex items-center space-x-3">
                    <User className="h-5 w-5 text-blue-300" />
                    <div>
                      <div className="text-sm text-gray-300">Student</div>
                      <div className="font-medium">{verificationResult.certificate.studentName}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-blue-300" />
                    <div>
                      <div className="text-sm text-gray-300">Course</div>
                      <div className="font-medium">{verificationResult.certificate.courseName}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Building className="h-5 w-5 text-blue-300" />
                    <div>
                      <div className="text-sm text-gray-300">Institution</div>
                      <div className="font-medium">{verificationResult.certificate.institution}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-blue-300" />
                    <div>
                      <div className="text-sm text-gray-300">Issue Date</div>
                      <div className="font-medium">{verificationResult.certificate.issueDate}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <p className="text-sm text-gray-400">
          All verifications are recorded on the blockchain for complete transparency
        </p>
      </div>
    </section>
  );
};

export default VerificationSection;