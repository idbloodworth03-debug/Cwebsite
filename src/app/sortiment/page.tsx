const CATEGORIES = [
  { title: "Obst & Gemüse", items: "Äpfel, Beeren, Marillen u.v.m. saisonal" },
  { title: "Backwaren", items: "Brot (Mo–Sa), Müsli, Mehl etc." },
  { title: "Süßes", items: "Kuchen, Germspeisen, Berliner, Kekse" },
  { title: "Fleisch", items: "Schweinefleisch, Geselchtes, Würste" },
  { title: "Milchprodukte", items: "Joghurt, Käse, Milch, Eis, Steaks" },
  { title: "Sonstiges", items: "Eier" },
];

export default function SortimentPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold text-stone-900">Sortiment</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {CATEGORIES.map((category) => (
          <div key={category.title} className="rounded-lg bg-stone-50 p-6">
            <h2 className="font-semibold text-stone-900">{category.title}</h2>
            <p className="mt-2 text-stone-600">{category.items}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
