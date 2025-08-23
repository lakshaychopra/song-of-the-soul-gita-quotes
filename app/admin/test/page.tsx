'use client';

import { useEffect } from 'react';

export default function TestPage() {
  useEffect(() => {
    console.log('Test page loaded');
    console.log('Cookies:', document.cookie);
    
    // Try to redirect after 2 seconds
    setTimeout(() => {
      console.log('Attempting redirect to /admin');
      window.location.href = '/admin';
    }, 2000);
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Test Page</h1>
      <p>This page will redirect to /admin in 2 seconds...</p>
      <p>Check console for logs</p>
      <button onClick={() => window.location.href = '/admin'}>
        Click to manually go to /admin
      </button>
    </div>
  );
}