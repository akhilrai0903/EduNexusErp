'use client';

import { ReactNode } from 'react';
import { Check } from 'lucide-react';

interface Step {
  number: number;
  title: string;
  description: string;
}

interface OnboardingLayoutProps {
  currentStep: number;
  children: ReactNode;
}

const steps: Step[] = [
  { number: 1, title: 'Welcome', description: 'Get started' },
  { number: 2, title: 'Organization', description: 'Basic info' },
  { number: 3, title: 'School Details', description: 'School information' },
  { number: 4, title: 'Subscription', description: 'Choose plan' },
  { number: 5, title: 'Admin Account', description: 'Create account' },
];

export default function OnboardingLayout({ currentStep, children }: OnboardingLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">School Suite</h1>
                <p className="text-sm text-gray-500">Complete School Management System</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Step {currentStep} of {steps.length}</p>
              <p className="text-xs text-gray-400">Setup in progress</p>
            </div>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center relative">
                {/* Step Circle */}
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    step.number < currentStep
                      ? 'bg-green-500 border-green-500'
                      : step.number === currentStep
                      ? 'bg-blue-600 border-blue-600 ring-4 ring-blue-100'
                      : 'bg-white border-gray-300'
                  }`}
                >
                  {step.number < currentStep ? (
                    <Check className="w-6 h-6 text-white" />
                  ) : (
                    <span
                      className={`text-lg font-semibold ${
                        step.number === currentStep ? 'text-white' : 'text-gray-400'
                      }`}
                    >
                      {step.number}
                    </span>
                  )}
                </div>

                {/* Step Label */}
                <div className="mt-2 text-center">
                  <p
                    className={`text-sm font-medium ${
                      step.number <= currentStep ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-xs text-gray-500 hidden sm:block">{step.description}</p>
                </div>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-4 mt-[-2rem]">
                  <div
                    className={`h-full transition-all duration-300 ${
                      step.number < currentStep ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {children}
        </div>
      </main>
    </div>
  );
}











