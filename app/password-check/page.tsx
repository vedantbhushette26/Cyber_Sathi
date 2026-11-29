import type { Metadata } from 'next';
import PasswordChecker from '@/components/PasswordChecker';

export const metadata: Metadata = {
  title: 'Password Strength Checker | Scam Samjho',
  description:
    'Analyze password strength locally in your browser and get privacy-safe AI recommendations.',
};

export default function PasswordCheckPage() {
  return <PasswordChecker />;
}
