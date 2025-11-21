'use client';

import AuthGuard from '@/components/AuthGuard';

export default function AdminPage() {
  return (
    <AuthGuard role="admin">
      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>
          <div className="bg-white shadow rounded-lg p-6">
            <p className="text-gray-700">Welcome to the admin area. Only admins can see this.</p>
            {/* Admin content goes here */}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
