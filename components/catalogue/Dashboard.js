import { formatNumber } from "@/components/catalogue/helpers";

export default function Dashboard({ stats, filteredTotal }) {
  const cards = [
    { label: "Total Records", value: formatNumber(stats.total) },
    { label: "Current Results", value: formatNumber(filteredTotal) },
    { label: "Top Department", value: stats.topDepartment },
  ];

  return (
    <section className="grid gap-[1px] bg-neutral-200 py-8 sm:grid-cols-3">
      {cards.map((card) => (
        <article key={card.label} className="bg-neutral-50 p-5">
          <p className="text-xs font-black uppercase tracking-[0.12em] text-neutral-500">
            {card.label}
          </p>
          <p className="mt-3 line-clamp-2 text-3xl font-black tracking-tight">
            {card.value}
          </p>
        </article>
      ))}
    </section>
  );
}
