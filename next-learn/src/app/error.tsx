'use client';

import { ErrorState } from '@/components/ErrorState';

export default function ErrorPage() {
  return <ErrorState message="Something went wrong." onRetry={() => window.location.reload()} />;
}