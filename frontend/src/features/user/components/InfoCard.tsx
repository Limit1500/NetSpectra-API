export function InfoCard({
  information,
  value,
}: {
  information: string;
  value: string;
}) {
  return (
    <>
      <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5">
        {" "}
        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {" "}
          {information}{" "}
        </p>{" "}
        <p className="mt-2 text-base font-medium text-white"> {value} </p>{" "}
      </div>{" "}
    </>
  );
}
