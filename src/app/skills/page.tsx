import { Suspense } from 'react';
import type { Metadata } from 'next';
import SkillsContent from './SkillsContent';

export const metadata: Metadata = {
  title: 'Browse skills',
  description:
    'Search and filter thousands of installable skills for the Minis AI agent.',
};

export default function SkillsPage() {
  return (
    <Suspense fallback={<div className="section"><div className="shell">Loading skills...</div></div>}>
      <SkillsContent />
    </Suspense>
  );
}
