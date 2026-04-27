import type { Metadata } from 'next';
import ConstructionView from '@/components/ConstructionView';

export const metadata: Metadata = {
  title: 'Página en construcción | BritCham Peru',
  description: 'Esta sección estará disponible muy pronto.',
  robots: { index: false, follow: false },
};

export default function EnConstruccionPage() {
  return <ConstructionView />;
}
