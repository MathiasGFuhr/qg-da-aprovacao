'use client';

interface DashboardMainProps {
  children: React.ReactNode;
}

export function DashboardMain({ children }: DashboardMainProps) {
  return (
    <div className="space-y-6">
      {children}
    </div>
  );
}
