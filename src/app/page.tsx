import { LandingPage } from '@/components/LandingPage';
import { loadStore } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const store = await loadStore();
  const activeServices = store.services.filter((s) => s.is_active === 1);

  return <LandingPage initialServices={activeServices} initialSettings={store.settings} />;
}
