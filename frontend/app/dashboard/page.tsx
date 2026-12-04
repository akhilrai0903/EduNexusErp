'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import Link from 'next/link';
import {
  Users,
  School,
  GraduationCap,
  DollarSign,
  TrendingUp,
  Calendar,
  AlertCircle,
  CheckCircle,
  Building2,
  BookOpen
} from 'lucide-react';
import { tenancyAPI, academicsAPI, financeAPI } from '@/lib/api';

interface Stats {
  totalTenants: number;
  totalSchools: number;
  totalStudents: number;
  totalRevenue: number;
  activeSubscriptions: number;
  trialSubscriptions: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    totalTenants: 0,
    totalSchools: 0,
    totalStudents: 0,
    totalRevenue: 0,
    activeSubscriptions: 0,
    trialSubscriptions: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      console.log('📊 Loading dashboard stats...');
      
      // Check if token exists before making API calls
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('❌ No token found');
        setLoading(false);
        return;
      }
      
      console.log('✅ Token found, fetching data...');
      
      const [tenantsRes, schoolsRes] = await Promise.all([
        tenancyAPI.getTenants(),
        tenancyAPI.getSchools(),
      ]);

      console.log('✅ Data loaded successfully');
      console.log('Tenants:', tenantsRes.data.length);
      console.log('Schools:', schoolsRes.data.length);

      setStats({
        totalTenants: tenantsRes.data.length,
        totalSchools: schoolsRes.data.length,
        totalStudents: 0, // Will be implemented with SIS module
        totalRevenue: 0, // Will be calculated from payments
        activeSubscriptions: tenantsRes.data.filter((t: any) => !t.isTrialActive).length,
        trialSubscriptions: tenantsRes.data.filter((t: any) => t.isTrialActive).length,
      });
    } catch (error: any) {
      console.error('❌ Error loading stats:', error);
      console.error('Error details:', {
        message: error.message,
        code: error.code,
        status: error.response?.status,
        data: error.response?.data
      });
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Organizations',
      value: stats.totalTenants,
      icon: Building2,
      color: 'blue',
      trend: '+12%',
    },
    {
      title: 'Total Schools',
      value: stats.totalSchools,
      icon: School,
      color: 'green',
      trend: '+8%',
    },
    {
      title: 'Total Students',
      value: stats.totalStudents || '---',
      icon: Users,
      color: 'purple',
      trend: 'Coming soon',
    },
    {
      title: 'Monthly Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      color: 'yellow',
      trend: '+15%',
    },
  ];

  const colorClasses: any = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    purple: 'bg-purple-500',
    yellow: 'bg-yellow-500',
  };

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your schools.</p>
      </div>

        {/* Stats Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading dashboard...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 ${colorClasses[stat.color]} bg-opacity-10 rounded-lg`}>
                        <Icon className={`w-6 h-6 ${colorClasses[stat.color].replace('bg-', 'text-')}`} />
                      </div>
                      {stat.trend !== 'Coming soon' && (
                        <span className="text-sm text-green-600 font-medium flex items-center">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          {stat.trend}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                    <p className="text-sm text-gray-600 mt-1">{stat.title}</p>
                  </div>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link href="/dashboard/organizations/new" className="block">
                    <div className="flex items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                      <Building2 className="w-5 h-5 text-blue-600 mr-3" />
                      <span className="font-medium text-gray-900">Add New Organization</span>
                    </div>
                  </Link>
                  <Link href="/dashboard/schools/new" className="block">
                    <div className="flex items-center p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors cursor-pointer">
                      <School className="w-5 h-5 text-green-600 mr-3" />
                      <span className="font-medium text-gray-900">Add New School</span>
                    </div>
                  </Link>
                  <Link href="/dashboard/academics/new" className="block">
                    <div className="flex items-center p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors cursor-pointer">
                      <GraduationCap className="w-5 h-5 text-purple-600 mr-3" />
                      <span className="font-medium text-gray-900">Create Academic Year</span>
                    </div>
                  </Link>
                  <Link href="/dashboard/classes/new" className="block">
                    <div className="flex items-center p-4 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors cursor-pointer">
                      <BookOpen className="w-5 h-5 text-indigo-600 mr-3" />
                      <span className="font-medium text-gray-900">Add New Class</span>
                    </div>
                  </Link>
                </div>
              </div>

              {/* Subscription Status */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Subscription Status</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">Active Subscriptions</p>
                        <p className="text-sm text-gray-600">{stats.activeSubscriptions} organizations</p>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-green-600">{stats.activeSubscriptions}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                    <div className="flex items-center">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mr-3" />
                      <div>
                        <p className="font-medium text-gray-900">Trial Subscriptions</p>
                        <p className="text-sm text-gray-600">{stats.trialSubscriptions} organizations</p>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-yellow-600">{stats.trialSubscriptions}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                <div className="flex items-start pb-4 border-b border-gray-100">
                  <div className="p-2 bg-blue-100 rounded-lg mr-4">
                    <Building2 className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">New organization created</p>
                    <p className="text-sm text-gray-600">Greenwood Education Network</p>
                    <p className="text-xs text-gray-400 mt-1">Just now</p>
                  </div>
                </div>
                
                <div className="flex items-start pb-4 border-b border-gray-100">
                  <div className="p-2 bg-green-100 rounded-lg mr-4">
                    <School className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">School setup completed</p>
                    <p className="text-sm text-gray-600">Greenwood Elementary School</p>
                    <p className="text-xs text-gray-400 mt-1">Just now</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="p-2 bg-purple-100 rounded-lg mr-4">
                    <CheckCircle className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">Trial subscription activated</p>
                    <p className="text-sm text-gray-600">30-day free trial started</p>
                    <p className="text-xs text-gray-400 mt-1">Just now</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
    </DashboardLayout>
  );
}

