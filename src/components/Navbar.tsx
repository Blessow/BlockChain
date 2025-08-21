import React from 'react';
import { GraduationCap, Shield, Search } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (type: 'login' | 'signup') => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-white/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-16">
          <div></div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Features
            </a>
            <a href="#verification" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              Verify Certificate
            </a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              About
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => onOpenAuth('login')}
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Login
            </button>
            <button
              onClick={() => onOpenAuth('signup')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;