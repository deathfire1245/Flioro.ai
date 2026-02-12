'use client';

import { useState } from 'react';
import { Chatbot, type Config } from '@/components/chatbot';
import { MainDashboard } from '@/components/dashboard/main-dashboard';

export default function DashboardPage() {
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [dashboardConfig, setDashboardConfig] = useState<Config | null>(null);

  const handleOnboardingComplete = (config: Config) => {
    setDashboardConfig(config);
    setOnboardingComplete(true);
  };

  return (
    <div className="container py-8">
      {onboardingComplete && dashboardConfig ? (
        <MainDashboard initialConfig={dashboardConfig} />
      ) : (
        <Chatbot onOnboardingComplete={handleOnboardingComplete} />
      )}
    </div>
  );
}
