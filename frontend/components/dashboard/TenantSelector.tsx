'use client';

import { useState, useEffect } from 'react';
import { Building2, Check, ChevronDown } from 'lucide-react';
import { tenancyAPI } from '@/lib/api';

interface Tenant {
  id: string;
  name: string;
  type: string;
}

interface TenantSelectorProps {
  onTenantChange?: (tenantId: string | null) => void;
}

export default function TenantSelector({ onTenantChange }: TenantSelectorProps) {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [selectedTenant, setSelectedTenant] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTenants();
  }, []);

  const loadTenants = async () => {
    try {
      const response = await tenancyAPI.getTenants();
      setTenants(response.data);
    } catch (error) {
      console.error('Failed to load tenants:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTenantSelect = (tenantId: string | null) => {
    setSelectedTenant(tenantId);
    setIsOpen(false);
    if (onTenantChange) {
      onTenantChange(tenantId);
    }
  };

  const selectedTenantName = selectedTenant 
    ? tenants.find(t => t.id === selectedTenant)?.name 
    : 'All Organizations';

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg">
        <Building2 className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Selector Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors min-w-[250px]"
      >
        <Building2 className={`w-5 h-5 ${selectedTenant ? 'text-blue-600' : 'text-gray-400'}`} />
        <div className="flex-1 text-left">
          <div className="text-xs text-gray-500">Viewing</div>
          <div className="text-sm font-medium text-gray-900 truncate">
            {selectedTenantName}
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-30" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu */}
          <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-40 max-h-96 overflow-auto">
            {/* All Organizations Option */}
            <button
              onClick={() => handleTenantSelect(null)}
              className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors ${
                !selectedTenant ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <Building2 className="w-5 h-5 text-gray-400" />
                <div className="text-left">
                  <div className="text-sm font-medium text-gray-900">All Organizations</div>
                  <div className="text-xs text-gray-500">Super Admin View</div>
                </div>
              </div>
              {!selectedTenant && (
                <Check className="w-5 h-5 text-blue-600" />
              )}
            </button>

            {/* Divider */}
            {tenants.length > 0 && (
              <div className="border-t border-gray-200 my-1" />
            )}

            {/* Tenant Options */}
            {tenants.map((tenant) => (
              <button
                key={tenant.id}
                onClick={() => handleTenantSelect(tenant.id)}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors ${
                  selectedTenant === tenant.id ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Building2 className={`w-5 h-5 ${selectedTenant === tenant.id ? 'text-blue-600' : 'text-gray-400'}`} />
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-900">{tenant.name}</div>
                    <div className="text-xs text-gray-500 capitalize">{tenant.type}</div>
                  </div>
                </div>
                {selectedTenant === tenant.id && (
                  <Check className="w-5 h-5 text-blue-600" />
                )}
              </button>
            ))}

            {/* No Tenants Message */}
            {tenants.length === 0 && (
              <div className="px-4 py-6 text-center">
                <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">No organizations yet</p>
                <p className="text-xs text-gray-400 mt-1">Create one to get started</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}











