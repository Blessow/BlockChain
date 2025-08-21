import React from 'react';
import { Shield, Award, Users, Check, Lock, Zap, Globe, FileCheck, Clock, HeartHandshake } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const mainFeatures = [
    {
      icon: Shield,
      title: 'Blockchain Security',
      description: 'Certificates secured on blockchain with immutable verification',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: Award,
      title: 'Digital Credentials',
      description: 'Issue and manage digital certificates with NFT technology',
      gradient: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Users,
      title: 'Multi-Role Access',
      description: 'Separate dashboards for administrators, students, and verifiers',
      gradient: 'from-purple-500 to-purple-600'
    }
  ];

  const additionalFeatures = [
    { icon: Check, text: 'Tamper-proof certificate verification' },
    { icon: Zap, text: 'Instant digital certificate issuance' },
    { icon: FileCheck, text: 'QR code verification system' },
    { icon: Clock, text: 'Academic credit tracking' },
    { icon: Globe, text: 'IPFS file storage integration' },
    { icon: HeartHandshake, text: 'Mobile-friendly interface' }
  ];

  const benefits = [
    { icon: Lock, text: 'Bank-level security' },
    { icon: Zap, text: 'Instant verification' },
    { icon: HeartHandshake, text: '24/7 support' }
  ];

  return (
    <section id="features" className="py-20 px-6 sm:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Why Choose EduCert */}
        <div className="text-center mb-16">
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform combines the security of blockchain with the convenience of digital certificates
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/70 backdrop-blur-sm p-8 rounded-2xl border border-white/20 hover:bg-white/90 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Complete Certificate Management Solution */}
        <div className="bg-gradient-to-br from-white/80 to-blue-50/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Complete Certificate Management Solution
              </h3>
              
              <div className="space-y-4 mb-8">
                {additionalFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <feature.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature.text}</span>
                  </div>
                ))}
              </div>

              <button className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-emerald-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Start Managing Certificates →
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-emerald-600 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
              
              <div className="relative">
                <h4 className="text-2xl font-bold mb-6">Ready to Get Started?</h4>
                <p className="text-blue-50 mb-6 leading-relaxed">
                  Join thousands of institutions already using blockchain certificates
                </p>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <benefit.icon className="h-5 w-5 text-blue-200" />
                      <span className="text-blue-50">{benefit.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;