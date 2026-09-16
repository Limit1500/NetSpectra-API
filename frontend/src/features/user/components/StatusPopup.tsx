export function StatusPopup({ statusMessage }: { statusMessage: string }) {
  return (
    <>
      <div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50
    flex items-center gap-3 rounded-lg border
    bg-slate-900 px-5 py-3 shadow-xl"
      >
        <span className="text-lg">✉️</span>

        <div>
          <p className="text-sm text-slate-400">{statusMessage}</p>
        </div>
      </div>
    </>
  );
}
