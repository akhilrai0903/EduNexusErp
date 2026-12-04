'use client';

import { GraduationCap, Users, BookOpen, DollarSign, Award, Shield, Check } from 'lucide-react';

interface Step1WelcomeProps {
  onNext: () => void;
}

export default function Step1Welcome({ onNext }: Step1WelcomeProps) {
  return (
    <div className="text-center space-y-8">
      {/* Hero Section */}
      <div className="space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-4">
          <GraduationCap className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900">
          Welcome to School Suite
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          The complete school management system designed for modern educational institutions
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
        <div className="p-6 rounded-xl bg-blue-50 border border-blue-100 hover:shadow-lg transition-shadow">
          <Users className="w-10 h-10 text-blue-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Student Management</h3>
          <p className="text-sm text-gray-600">Complete student information system with admissions, attendance, and records</p>
        </div>
        
        <div className="p-6 rounded-xl bg-green-50 border border-green-100 hover:shadow-lg transition-shadow">
          <BookOpen className="w-10 h-10 text-green-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Academics</h3>
          <p className="text-sm text-gray-600">Manage classes, subjects, timetables, and academic calendars effortlessly</p>
        </div>
        
        <div className="p-6 rounded-xl bg-purple-50 border border-purple-100 hover:shadow-lg transition-shadow">
          <DollarSign className="w-10 h-10 text-purple-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Finance</h3>
          <p className="text-sm text-gray-600">Fee management, payment processing, and financial reporting in one place</p>
        </div>
        
        <div className="p-6 rounded-xl bg-yellow-50 border border-yellow-100 hover:shadow-lg transition-shadow">
          <Award className="w-10 h-10 text-yellow-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Exams & Grades</h3>
          <p className="text-sm text-gray-600">Comprehensive exam management with automated grade calculations</p>
        </div>
        
        <div className="p-6 rounded-xl bg-red-50 border border-red-100 hover:shadow-lg transition-shadow">
          <Shield className="w-10 h-10 text-red-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Security</h3>
          <p className="text-sm text-gray-600">Multi-tenant architecture with role-based access control</p>
        </div>
        
        <div className="p-6 rounded-xl bg-indigo-50 border border-indigo-100 hover:shadow-lg transition-shadow">
          <GraduationCap className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
          <h3 className="font-semibold text-gray-900 mb-2">Parent Portal</h3>
          <p className="text-sm text-gray-600">Keep parents informed with real-time updates and notifications</p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="space-y-6 pt-8">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Let's get your school set up!</h3>
          <p className="text-gray-600 mb-4">
            This quick 5-step process will help you configure your school and get started in minutes.
          </p>
          <ul className="text-left space-y-2 text-sm text-gray-700 max-w-md mx-auto">
            <li className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              Create your organization profile
            </li>
            <li className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              Add school information
            </li>
            <li className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              Choose your subscription plan
            </li>
            <li className="flex items-center">
              <Check className="w-4 h-4 text-green-500 mr-2" />
              Set up admin account
            </li>
          </ul>
        </div>

        <button
          onClick={onNext}
          className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          Start Setup →
        </button>

        <p className="text-sm text-gray-500">
          Takes approximately 5 minutes to complete
        </p>
      </div>
    </div>
  );
}

