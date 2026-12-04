'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import OnboardingLayout from '@/components/onboarding/OnboardingLayout';
import Step1Welcome from '@/components/onboarding/Step1Welcome';
import Step2Organization from '@/components/onboarding/Step2Organization';
import Step3School from '@/components/onboarding/Step3School';
import Step4Subscription from '@/components/onboarding/Step4Subscription';
import Step5Admin from '@/components/onboarding/Step5Admin';
import Step6Success from '@/components/onboarding/Step6Success';
import { tenancyAPI, authAPI } from '@/lib/api';
import { setAuth } from '@/lib/auth';

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<any>({});

  const handleStep2 = (data: any) => {
    setFormData({ ...formData, organization: data });
    setCurrentStep(3);
  };

  const handleStep3 = (data: any) => {
    setFormData({ ...formData, school: data });
    setCurrentStep(4);
  };

  const handleStep4 = (plan: string) => {
    setFormData({ ...formData, subscription: { plan } });
    setCurrentStep(5);
  };

  const handleStep5 = async (adminData: any) => {
    setIsLoading(true);
    
    try {
      console.log('🚀 Starting onboarding process...');
      
      // Step 1: Create Super Admin User First (with dummy tenant/school IDs)
      console.log('📝 Step 1: Creating super admin user...');
      const dummyId = '00000000-0000-0000-0000-000000000000';
      const registerResponse = await authAPI.register({
        email: adminData.email,
        password: adminData.password,
        role: 'super_admin',
        tenantId: dummyId,
        schoolId: dummyId,
        firstName: adminData.firstName,
        lastName: adminData.lastName,
        phoneNumber: adminData.phoneNumber,
      });

      // Save authentication token for subsequent calls
      setAuth(registerResponse.data.accessToken, registerResponse.data.user);
      console.log('✅ Super admin created and authenticated');

      // Step 2: Create Tenant (now authenticated as super_admin)
      console.log('🏢 Step 2: Creating tenant organization...');
      const tenantResponse = await tenancyAPI.createTenant({
        name: formData.organization.name,
        subdomain: formData.organization.subdomain,
        domain: formData.organization.domain || `${formData.organization.subdomain}.com`,
        contactEmail: formData.organization.contactEmail,
        contactPhone: formData.organization.contactPhone,
        isTrialActive: true,
        settings: {
          timezone: 'America/New_York',
          dateFormat: 'MM/DD/YYYY',
          currency: 'USD',
          language: 'en',
        },
      });

      const tenantId = tenantResponse.data.id;
      console.log('✅ Tenant created:', tenantId);

      // Step 3: Create School
      console.log('🏫 Step 3: Creating school...');
      const schoolResponse = await tenancyAPI.createSchool({
        tenantId,
        ...formData.school,
      });

      const schoolId = schoolResponse.data.id;
      console.log('✅ School created:', schoolId);

      // Step 4: Create Subscription
      console.log('💳 Step 4: Creating subscription...');
      const today = new Date();
      const trialEnd = new Date(today);
      trialEnd.setDate(trialEnd.getDate() + 30);

      await tenancyAPI.createSubscription({
        tenantId,
        plan: formData.subscription.plan,
        startDate: today.toISOString().split('T')[0],
        endDate: trialEnd.toISOString().split('T')[0],
        amount: formData.subscription.plan === 'basic' ? 99 : 
                formData.subscription.plan === 'standard' ? 299 : 699,
        status: 'trial',
      });
      console.log('✅ Subscription created');

      console.log('🎉 Onboarding complete! Redirecting to success page...');

      // Store organization info for success page
      setFormData({
        ...formData,
        admin: adminData,
        tenantId,
        schoolId,
      });

      setCurrentStep(6);
    } catch (error: any) {
      console.error('Onboarding error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Setup failed. Please try again.';
      alert(`Error: ${errorMessage}\n\nPlease check the console for more details.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <OnboardingLayout currentStep={currentStep}>
      {currentStep === 1 && (
        <Step1Welcome onNext={() => setCurrentStep(2)} />
      )}
      
      {currentStep === 2 && (
        <Step2Organization
          onNext={handleStep2}
          onBack={() => setCurrentStep(1)}
          initialData={formData.organization}
        />
      )}
      
      {currentStep === 3 && (
        <Step3School
          onNext={handleStep3}
          onBack={() => setCurrentStep(2)}
          initialData={formData.school}
        />
      )}
      
      {currentStep === 4 && (
        <Step4Subscription
          onNext={handleStep4}
          onBack={() => setCurrentStep(3)}
        />
      )}
      
      {currentStep === 5 && (
        <Step5Admin
          onSubmit={handleStep5}
          onBack={() => setCurrentStep(4)}
          isLoading={isLoading}
        />
      )}
      
      {currentStep === 6 && (
        <Step6Success
          organizationName={formData.organization?.name}
          schoolName={formData.school?.name}
          email={formData.admin?.email}
        />
      )}
    </OnboardingLayout>
  );
}
