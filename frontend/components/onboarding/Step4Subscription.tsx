'use client';

import { useState } from 'react';
import { CreditCard, Check, Sparkles } from 'lucide-react';

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  students: number;
  staff: number;
  storage: number;
  features: string[];
  recommended?: boolean;
}

interface Step4SubscriptionProps {
  onNext: (plan: string) => void;
  onBack: () => void;
}

const plans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 99,
    students: 100,
    staff: 10,
    storage: 5,
    features: ['Student Management', 'Attendance Tracking', 'Basic Reports', 'Email Support'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 299,
    students: 500,
    staff: 50,
    storage: 20,
    features: ['Everything in Basic', 'Exams & Grading', 'Fee Management', 'Parent Portal', 'Priority Support'],
    recommended: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 699,
    students: 2000,
    staff: 200,
    storage: 100,
    features: ['Everything in Standard', 'Staff Management', 'Library System', 'Transport & Hostel', 'CBT System', 'Advanced Analytics', '24/7 Support'],
  },
];

export default function Step4Subscription({ onNext, onBack }: Step4SubscriptionProps) {
  const [selectedPlan, setSelectedPlan] = useState('standard');

  const handleSubmit = () => {
    onNext(selectedPlan);
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
          <CreditCard className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Choose Your Plan</h2>
        <p className="text-gray-600">Select a plan that fits your school's needs</p>
        <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
          🎉 30-Day Free Trial • No Credit Card Required
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            onClick={() => setSelectedPlan(plan.id)}
            className={`relative cursor-pointer rounded-2xl p-6 transition-all duration-200 ${
              selectedPlan === plan.id
                ? 'bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-600 shadow-xl scale-105'
                : 'bg-white border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg'
            }`}
          >
            {plan.recommended && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" />
                  RECOMMENDED
                </span>
              </div>
            )}

            {selectedPlan === plan.id && (
              <div className="absolute -top-3 -right-3">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
              </div>
            )}

            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold text-gray-900">${plan.price}</span>
                <span className="text-gray-600 ml-2">/month</span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Students:</span>
                <span className="font-semibold">{plan.students.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Staff:</span>
                <span className="font-semibold">{plan.staff}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Storage:</span>
                <span className="font-semibold">{plan.storage} GB</span>
              </div>
            </div>

            <div className="space-y-2">
              {plan.features.map((feature, idx) => (
                <div key={idx} className="flex items-start">
                  <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
        <p className="text-sm text-blue-800">
          <strong>Free Trial:</strong> Try any plan free for 30 days. Cancel anytime. No credit card required for trial.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
        >
          ← Back
        </button>
        <button
          onClick={handleSubmit}
          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          Continue →
        </button>
      </div>
    </div>
  );
}











