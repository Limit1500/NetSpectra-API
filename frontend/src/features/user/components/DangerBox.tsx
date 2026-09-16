export function DangerBox({ handleDelete }: { handleDelete: () => void }) {
  return (
    <>
      <section className="mt-6 overflow-hidden rounded-2xl border border-red-900/70 bg-red-950/10">
        <div className="border-b border-red-900/60 px-7 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/10">
              <svg
                className="h-5 w-5 text-red-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.29 3.86l-8.18 14A2 2 0 0 0 3.82 21h16.36a2 2 0 0 0 1.73-3.14l-8.18-14a2 2 0 0 0-3.44 0Z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-base font-semibold text-red-300">
                Danger zone
              </h2>
              <p className="mt-1 text-sm text-red-400/70">
                Irreversible account actions
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 px-7 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-200">Delete account</p>
            <p className="mt-1 max-w-xl text-sm text-slate-500">
              Permanently delete your account and all associated data. This
              action cannot be undone.
            </p>
          </div>
          <button
            onClick={handleDelete}
            type="button"
            className="shrink-0 rounded-lg border border-red-800 bg-red-950/50 px-5 py-2.5 text-sm font-medium text-red-400 transition hover:border-red-700 hover:bg-red-900/50 hover:text-red-300 active:scale-[0.98]"
          >
            Delete account
          </button>
        </div>
      </section>
    </>
  );
}
