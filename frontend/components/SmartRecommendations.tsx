import type { Car } from "@/types/search";
import CarCard from "@/components/CarCard";



export interface RecommendationGroup {
  id: string;
  title: string;
  description: string;
  cars: Car[];
}

interface SmartRecommendationsProps {
  groups: RecommendationGroup[];
}

export default function SmartRecommendations({groups,}: SmartRecommendationsProps) {
  if (groups.length === 0) return null;
  return (
    <section className="mt-10 space-y-6">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ai-background text-ai-primary">
          <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
            <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
          </svg>
        </span>

        <div>
          <h2 className="text-base font-extrabold text-foreground">
            پیشنهادهای جایگزین
          </h2>
          <p className="mt-0.5 text-xs text-text-secondary">
            گزینه‌های دیگری که می‌توانند با درخواست شما مطابقت داشته باشند
          </p>
        </div>
      </div>

      {groups.map((group) => (
        <section key={group.id} className="rounded-2xl border border-ai-border bg-ai-background p-4 sm:p-5">
          <div className="mb-5">
            <h3 className="text-sm font-bold text-foreground">
              {group.title}
            </h3>

            <p className="mt-1 text-xs leading-7 text-text-secondary">
              {group.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {group.cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}