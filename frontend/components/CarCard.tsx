import type { Car } from "@/types/search";



interface CarCardProps {
  car: Car;
}

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value);

const conditionLabels: Record<string, string> = {
  new: "صفر",
  used: "کارکرده",
};

const paintLabels: Record<string, string> = {
  factory_paint: "بدون رنگ",
  spot_paint: "یک لکه رنگ",
  partial_paint: "چند لکه رنگ",
  full_paint: "تمام‌رنگ",
};

export default function CarCard({ car }: CarCardProps) {
  return (
    <article className="group m-2 overflow-hidden rounded-2xl border border-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_12px_30px_rgba(32,36,58,0.09)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-secondary">
        <img src={`${process.env.NODE_ENV === "production" ? "/smart-search" : ""}${car.image}`} alt={`${car.brand} ${car.model} ${car.trim}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>

        <span className="absolute right-3 top-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-foreground shadow-sm">
          {conditionLabels[car.condition] ?? car.condition}
        </span>

        <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-text-secondary shadow-sm">
          {car.city}
        </span>
      </div>

      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-base font-extrabold text-foreground">
            {car.brand} {car.model}
          </h3>
          <p className="mt-1 text-xs text-text-secondary">{car.trim}</p>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-y-3 rounded-xl bg-surface-secondary p-3">
          <div>
            <p className="text-[11px] text-text-muted">سال ساخت</p>
            <p className="mt-1 text-xs font-bold text-foreground">
              {formatNumber(car.year)}
            </p>
          </div>

          <div>
            <p className="text-[11px] text-text-muted">کارکرد</p>
            <p className="mt-1 text-xs font-bold text-foreground">
              {formatNumber(car.mileage_km)} کیلومتر
            </p>
          </div>

          <div>
            <p className="text-[11px] text-text-muted">گیربکس</p>
            <p className="mt-1 text-xs font-bold text-foreground">
              {car.transmission === "automatic" ? "اتوماتیک" : "دنده‌ای"}
            </p>
          </div>

          <div>
            <p className="text-[11px] text-text-muted">وضعیت رنگ</p>
            <p className="mt-1 text-xs font-bold text-foreground">
              {paintLabels[car.paint_condition] ?? car.paint_condition}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-3">
          <div>
            <p className="text-[11px] text-text-muted">قیمت</p>
            <p className="mt-1 text-base font-extrabold text-primary">
              {formatNumber(car.price_toman)}
              <span className="mr-1 text-[11px] font-medium text-text-secondary">
                تومان
              </span>
            </p>
          </div>

          <div className="text-left">
            <p className="text-[11px] text-text-muted">فروشنده</p>
            <p className="mt-1 text-xs font-semibold text-foreground">
              {car.seller}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
