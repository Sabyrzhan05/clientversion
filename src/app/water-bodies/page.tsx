import { ProtectedShell } from '@/components/ProtectedShell';
import { PageHeader } from '@/components/PageHeader';
import { WaterBodiesExplorer } from '@/components/WaterBodiesExplorer';

export default function WaterBodiesPage() {
  return (
    <ProtectedShell>
      <div className="stack">
        <PageHeader
          title="Озёра"
          description="Карта MapLibre со всеми водоёмами"
        />
        <WaterBodiesExplorer />
      </div>
    </ProtectedShell>
  );
}
