type Props = {
  name: string;
  runs: number;
  balls: number;
  striker?: boolean;
};

export default function PlayerCard({
  name,
  runs,
  balls,
  striker,
}: Props) {
  return (
    <div className="rounded-2xl bg-slate-800/70 border border-cyan-500/20 p-6 hover:scale-[1.02] transition-all">

      <div className="flex justify-between items-center">

        <div>
          <p className="text-slate-400 text-sm uppercase">
            Batsman
          </p>

          <h2 className="text-2xl font-bold text-white mt-1">
            {name} {striker && "⭐"}
          </h2>
        </div>

        <div className="text-right">
          <div className="text-4xl font-black text-cyan-400">
            {runs}
          </div>

          <div className="text-slate-400">
            ({balls})
          </div>
        </div>

      </div>

    </div>
  );
}