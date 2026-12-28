import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import LegalPage from '@/components/LegalPage';
import { fetchContent } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Privacy Policy — Addymize Web Solutions',
};

export default async function PrivacyPolicyPage() {
  const legal = await fetchContent('legal_pages');
  return (
    <SiteShell showContact={false}>
      <LegalPage data={legal['privacy-policy']} fallbackTitle="Privacy Policy" />
    </SiteShell>
  );
}
