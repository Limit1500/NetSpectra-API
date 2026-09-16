import { InfoCard } from "./InfoCard";

export function AccountBox({
  username,
  email,
  createdAt,
  updatedAt,
  handlePatch,
}: {
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  handlePatch: () => Promise<void>;
}) {
  return (
    <>
      <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/20">
        {/* Card header */}
        <div className="border-b border-slate-800 px-7 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Account information
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Your account details and activity information
              </p>
            </div>
            <div className="hidden rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-400 sm:block">
              Account active
            </div>
          </div>
        </div>
        {/* Information */}
        <div className="px-7 py-7">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <InfoCard information="Username" value={username} />
            <InfoCard information="Email address" value={email} />
            <InfoCard information="Account created" value={createdAt} />
            <InfoCard information="Last updated" value={updatedAt} />
          </div>
          {/* Modify */}
          <div className="mt-7 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/40 px-5 py-4">
            <div>
              <p className="text-sm font-medium text-slate-200">
                Account details
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Change your username or email address
              </p>
            </div>
            <button
              onClick={handlePatch}
              type="button"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500 active:scale-[0.98]"
            >
              Modify data
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
