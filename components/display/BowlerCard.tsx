export default function BowlerCard() {
  return (
    <div className="rounded-2xl bg-slate-800/70 border border-cyan-500/20 p-6">

      <p className="text-slate-400 uppercase text-sm">
        Current Bowler
      </p>

      <h2 className="text-3xl font-bold text-white mt-2">
        Bumrah
      </h2>

      <div className="mt-4 flex justify-between">

        <div>
          <p className="text-slate-400 text-sm">
            Overs
          </p>

          <p className="text-cyan-400 text-2xl">
            3.2
          </p>
        </div>

        <div>
          <p className="text-slate-400 text-sm">
            Wickets
          </p>

          <p className="text-cyan-400 text-2xl">
            2
          </p>
        </div>

      </div>

    </div>
  );
}