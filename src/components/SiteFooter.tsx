export default function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-stone-500">
        <p>vonumadum &middot; saisonal &amp; ehrlich, direkt von ~25 Bauern aus der Region.</p>
        <p className="mt-1">
          &copy; {new Date().getFullYear()} vonumadum. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
