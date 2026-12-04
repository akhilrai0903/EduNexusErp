'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { GraduationCap, Plus, Calendar, BookOpen, Users } from 'lucide-react';
import { academicsAPI } from '@/lib/api';
import Link from 'next/link';

export default function AcademicsPage() {
  const [academicYears, setAcademicYears] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [yearsRes, classesRes] = await Promise.all([
        academicsAPI.getAcademicYears(),
        academicsAPI.getClasses(),
      ]);
      setAcademicYears(yearsRes.data);
      setClasses(classesRes.data);
    } catch (error) {
      console.error('Error loading academics data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Academic Management</h1>
            <p className="text-gray-600 mt-2">Manage academic years, classes, and subjects</p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Academic Years</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{academicYears.length}</p>
                  </div>
                  <Calendar className="w-12 h-12 text-purple-600 opacity-20" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Classes</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{classes.length}</p>
                  </div>
                  <BookOpen className="w-12 h-12 text-indigo-600 opacity-20" />
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Subjects</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">---</p>
                  </div>
                  <GraduationCap className="w-12 h-12 text-blue-600 opacity-20" />
                </div>
              </div>
            </div>

            {/* Academic Years Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Academic Years</h2>
                <button className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Academic Year
                </button>
              </div>

              {academicYears.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No academic years created yet</p>
                  <button className="mt-4 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                    Create First Academic Year
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {academicYears.map((year) => (
                    <div
                      key={year.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-purple-500 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{year.name}</h3>
                        {year.isCurrent && (
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {new Date(year.startDate).toLocaleDateString()} - {new Date(year.endDate).toLocaleDateString()}
                      </p>
                      <div className="mt-3 text-xs text-gray-500">
                        Classes: {year.classes?.length || 0}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Classes Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Classes</h2>
                <button className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Class
                </button>
              </div>

              {classes.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No classes created yet</p>
                  <button className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                    Create First Class
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {classes.map((cls) => (
                    <div
                      key={cls.id}
                      className="border border-gray-200 rounded-lg p-4 hover:border-indigo-500 transition-colors"
                    >
                      <h3 className="font-semibold text-gray-900 mb-1">{cls.name}</h3>
                      {cls.shortName && (
                        <p className="text-xs text-gray-500 mb-2">{cls.shortName}</p>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center text-xs text-gray-600">
                          <Users className="w-4 h-4 mr-1" />
                          {cls.students?.length || 0}/{cls.maxStudents || 'Unlimited'}
                        </div>
                        <div className="text-xs text-gray-500">
                          {cls.sections?.length || 0} sections
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}











