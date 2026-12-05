import type { Car } from "@/types/search";
import CarCard from "@/components/CarCard";



interface ResultsSectionProps {
  cars: Car[];
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value);

export default function ResultsSection({cars}: ResultsSectionProps) {
  return (
    <section className="min-w-0">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-extrabold text-foreground">
            خودروهای موجود
          </h2>

          <p className="mt-1 text-xs text-text-secondary">
            {formatNumber(cars.length)} خودرو برای بررسی پیدا شد
          </p>
        </div>
      </div>

      {cars.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
          <p className="text-sm font-bold text-foreground">
            خودرویی پیدا نشد
          </p>

          <p className="mt-2 text-xs text-text-secondary">
            با تغییر فیلترها می‌توانید نتایج دیگری را بررسی کنید.
          </p>
        </div>
      )}
    </section>
  );
}