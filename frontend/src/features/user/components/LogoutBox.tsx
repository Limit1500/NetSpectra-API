export function LogoutBox({ handleLogout }: { handleLogout: () => void }) {
  return (
    <>
      <section className="mt-6 rounded-2xl border border-slate-800 bg-slate-900 p-7">
        <div className="flex items-center justify-between gap-6">
          <div>
            <h2 className="text-base font-semibold text-white">Session</h2>
            <p className="mt-1 text-sm text-slate-400">
              Sign out of your current session on this device
            </p>
          </div>
          <button
            onClick={handleLogout}
            type="button"
            className="shrink-0 rounded-lg border border-slate-700 bg-slate-800 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-700 hover:text-white active:scale-[0.98]"
          >
            Log out
          </button>
        </div>
      </section>
    </>
  );
}
