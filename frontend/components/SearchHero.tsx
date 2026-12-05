"use client";

interface SearchHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
}

// const examples = [
//   "پژو ۲۰۷ اتوماتیک تا ۸۰۰ میلیون",
//   "سمند سورن بدون رنگ و کم‌کارکرد",
//   "شاسی‌بلند خانوادگی تا ۲ میلیارد",
// ];

export default function SearchHero({query,onQueryChange,onSearch}: SearchHeroProps) {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) return;
    onSearch();
  }
  return (
    <section className="mx-auto w-full max-w-[1050px] px-5 pt-12 pb-8 mb-10 lg:pt-16">
      <div className="mb-7 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary-light px-3 py-1.5 text-xs font-semibold text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" />
          جستجوی خودرو با هوش مصنوعی
        </div>
        <h2 className="text-2xl font-extrabold leading-relaxed tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          خودروی دلخواهت رو
          <span className="text-primary"> هوشمندانه </span>
          پیدا کن
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="rounded-2xl border border-border bg-white shadow-[0_8px_35px_rgba(32,36,58,0.06)] transition-all focus-within:border-primary/40 focus-within:shadow-[0_8px_35px_rgba(53,99,233,0.10)] sm:rounded-3xl sm:p-4">
          <textarea value={query} onChange={(event) => onQueryChange(event.target.value)}rows={3} placeholder="مثلاً یک خودروی خانوادگی کم‌کارکرد، بدون رنگ، با بودجه حدود یک میلیارد تومان می‌خوام..." className="min-h-[30px] w-full resize-none border-0 bg-transparent px-2 py-2 text-sm leading-8 text-foreground outline-none placeholder:text-text-muted focus:ring-0 sm:text-base"/>
          <div className="mt-3 flex flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="px-2 text-xs text-text-muted">
              جستجوی خودت رو به زبان طبیعی بنویس مثلاً :
              پژو ۲۰۷ اتوماتیک تا ۸۰۰ میلیون
            </p>
            <button type="submit" disabled={!query.trim()} className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50">
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              جستجوی خودرو
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
