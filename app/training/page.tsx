import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth';
import TrainingClient from '@/components/TrainingClient';

const ALLOWED_MODULES = new Set([
  'ALL',
  'WHATSAPP',
  'UPI',
  'JOB_OFFER',
  'SMS',
  'EMAIL',
  'FAKE_AD',
  'WEBPAGE',
]);

export default async function TrainingPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const user = await getSessionUser();

  if (!user) {
    redirect('/auth/signin');
  }

  const { type } = await searchParams;
  const initialModule =
    type && ALLOWED_MODULES.has(type.toUpperCase())
      ? type.toUpperCase()
      : 'ALL';

  return <TrainingClient initialModule={initialModule} />;
}
