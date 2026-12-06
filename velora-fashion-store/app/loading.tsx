export default function Loading() {
  return (
    <div className="container page-pad" aria-live="polite" aria-busy="true">
      <div className="empty-state">
        <span className="eyebrow">VELORA</span>
        <h2>Preparing the collection…</h2>
      </div>
    </div>
  );
}
