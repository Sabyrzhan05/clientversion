import Link from 'next/link';
import Image from "next/image";
import { ProtectedShell } from '@/components/ProtectedShell';
import { PageHeader } from '@/components/PageHeader';
import { KpiCard } from '@/components/KpiCard';

export default function HomePage() {
  return (
    <ProtectedShell>
      <div className="stack">
        <PageHeader
          title="Главная"
          description="Сайт для просмотра озёр, карты и аналитики по каждому водоёму."
          action={
            <Link className="btn" href="/water-bodies">
              Исследовать озёра
            </Link>
          }
        />

        <section className="grid cards-3">
          <KpiCard title="Карта водоёмов" value="MapLibre" hint="Выбор озера на карте и через dropdown" />
          <KpiCard title="Личный кабинет" value="Профиль" hint="Данные пользователя" />
          <KpiCard title="Дашборд озера" value="Графики" hint="Фильтр по году и параметру" />
        </section>

        <section className="card p-0 overflow-hidden relative group">
  <Image
    src="/images/lake-preview.jpeg"
    alt="Озёра"
    width={1200}
    height={600}
    className="w-full h-[360px] object-cover transition-transform duration-500 group-hover:scale-105"
  />

  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
</section>
      </div>
    </ProtectedShell>
  );
}
