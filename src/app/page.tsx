import Link from "next/link";

const BAUERNLADEN_FACTS = [
  "25 Bauern aus der Region",
  "Ø 10km entfernt",
  "saisonal & ehrlich",
  "Vielfalt aus kleinstrukturierten Bauernhöfen",
  "die Umkehr des Großhandels",
];

const SORTIMENT_FACTS = [
  "Äpfel, Beeren, Marillen uvm. saisonal",
  "Brot (Mo–Sa), Müsli, Mehl etc.",
  "Kuchen, Germspeisen, Berliner, Kekse",
  "Schweinefleisch, Geselchtes, Würste",
  "Joghurt, Käse, Milch, Eis, Steaks",
  "Eier",
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative flex h-[70vh] min-h-[420px] items-end overflow-hidden bg-stone-800">
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 text-white">
          <h1 className="text-4xl font-bold sm:text-5xl">vonumadum</h1>
          <p className="mt-3 max-w-xl text-lg text-stone-100">
            Saisonal, ehrlich, direkt vom Bauern &mdash; unser Laden bringt dich
            näher an die Höfe deiner Region.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/sortiment"
              className="rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:bg-amber-400"
            >
              Sortiment ansehen
            </Link>
            <Link
              href="/neues"
              className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
            >
              Neues entdecken
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2">
        <div>
          <h2 className="text-xl font-semibold text-stone-900">Bauernladen</h2>
          <ul className="mt-4 space-y-2 text-stone-600">
            {BAUERNLADEN_FACTS.map((fact) => (
              <li key={fact} className="flex gap-2">
                <span className="text-amber-500">•</span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-stone-900">Sortiment</h2>
          <ul className="mt-4 space-y-2 text-stone-600">
            {SORTIMENT_FACTS.map((fact) => (
              <li key={fact} className="flex gap-2">
                <span className="text-amber-500">•</span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
