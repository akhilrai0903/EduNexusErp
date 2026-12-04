'use client';

import { CheckCircle, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Step6SuccessProps {
  organizationName: string;
  schoolName: string;
  email: string;
}

export default function Step6Success({ organizationName, schoolName, email }: Step6SuccessProps) {
  const router = useRouter();

  return (
    <div className="text-center space-y-8">
      {/* Success Icon */}
      <div className="space-y-4">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-4 animate-bounce">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900">
          🎉 All Set!
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Your school is now ready to use School Suite
        </p>
      </div>

      {/* Success Details */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-8 border border-green-200 max-w-md mx-auto">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Setup Complete</h3>
        <div className="space-y-3 text-left">
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Organization Created</p>
              <p className="text-sm text-gray-600">{organizationName}</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">School Set Up</p>
              <p className="text-sm text-gray-600">{schoolName}</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">Admin Account Created</p>
              <p className="text-sm text-gray-600">{email}</p>
            </div>
          </div>
          <div className="flex items-start">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">30-Day Trial Activated</p>
              <p className="text-sm text-gray-600">Full access until {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Next?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <h4 className="font-semibold text-gray-900 mb-2">1. Explore Dashboard</h4>
            <p className="text-sm text-gray-600">Familiarize yourself with the interface and features</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <h4 className="font-semibold text-gray-900 mb-2">2. Add Academic Year</h4>
            <p className="text-sm text-gray-600">Set up your current academic calendar</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <h4 className="font-semibold text-gray-900 mb-2">3. Create Classes</h4>
            <p className="text-sm text-gray-600">Define grades and sections for your school</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
            <h4 className="font-semibold text-gray-900 mb-2">4. Invite Staff</h4>
            <p className="text-sm text-gray-600">Add teachers and administrative staff</p>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button
        onClick={() => router.push('/dashboard')}
        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center"
      >
        Go to Dashboard
        <ArrowRight className="w-5 h-5 ml-2" />
      </button>
    </div>
  );
}











