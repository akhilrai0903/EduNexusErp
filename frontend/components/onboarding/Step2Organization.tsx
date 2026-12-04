'use client';

import { useForm } from 'react-hook-form';
import { Building2, Globe, Mail, Phone } from 'lucide-react';

interface OrganizationData {
  name: string;
  subdomain: string;
  domain: string;
  contactEmail: string;
  contactPhone: string;
}

interface Step2OrganizationProps {
  onNext: (data: OrganizationData) => void;
  onBack: () => void;
  initialData?: Partial<OrganizationData>;
}

export default function Step2Organization({ onNext, onBack, initialData }: Step2OrganizationProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<OrganizationData>({
    defaultValues: initialData,
  });

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-4">
          <Building2 className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Organization Information</h2>
        <p className="text-gray-600">Tell us about your educational organization</p>
      </div>

      <form onSubmit={handleSubmit(onNext)} className="space-y-6">
        {/* Organization Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Organization Name *
          </label>
          <input
            {...register('name', { required: 'Organization name is required' })}
            type="text"
            placeholder="e.g., Greenwood Education Network"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        {/* Subdomain */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subdomain *
          </label>
          <div className="flex items-center">
            <input
              {...register('subdomain', {
                required: 'Subdomain is required',
                pattern: {
                  value: /^[a-z0-9-]+$/,
                  message: 'Only lowercase letters, numbers, and hyphens allowed'
                }
              })}
              type="text"
              placeholder="greenwood-edu"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <span className="px-4 py-3 bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg text-gray-600">
              .schoolsuite.com
            </span>
          </div>
          {errors.subdomain && (
            <p className="mt-1 text-sm text-red-600">{errors.subdomain.message}</p>
          )}
          <p className="mt-1 text-xs text-gray-500">This will be your unique URL</p>
        </div>

        {/* Domain */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Globe className="w-4 h-4 inline mr-1" />
            Custom Domain (Optional)
          </label>
          <input
            {...register('domain')}
            type="text"
            placeholder="e.g., greenwood-edu.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="mt-1 text-xs text-gray-500">You can add your custom domain later</p>
        </div>

        {/* Contact Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Mail className="w-4 h-4 inline mr-1" />
            Contact Email *
          </label>
          <input
            {...register('contactEmail', {
              required: 'Contact email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            })}
            type="email"
            placeholder="admin@greenwood-edu.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.contactEmail && (
            <p className="mt-1 text-sm text-red-600">{errors.contactEmail.message}</p>
          )}
        </div>

        {/* Contact Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Phone className="w-4 h-4 inline mr-1" />
            Contact Phone *
          </label>
          <input
            {...register('contactPhone', { required: 'Contact phone is required' })}
            type="tel"
            placeholder="+1 (555) 123-4567"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.contactPhone && (
            <p className="mt-1 text-sm text-red-600">{errors.contactPhone.message}</p>
          )}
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
            type="submit"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Continue →
          </button>
        </div>
      </form>
    </div>
  );
}










