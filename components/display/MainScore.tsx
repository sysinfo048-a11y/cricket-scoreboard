type Props = {
  battingTeam: string;
  bowlingTeam: string;
  runs: number;
  wickets: number;
  overs: string;
};

export default function MainScore({
  battingTeam,
  bowlingTeam,
  runs,
  wickets,
  overs,
}: Props) {
  return (
    <div className="text-center py-12">

      <h2 className="text-6xl font-black text-white tracking-wide">
        {battingTeam}
      </h2>

      <div className="text-[120px] font-black text-cyan-400 leading-none mt-6">
        {runs}/{wickets}
      </div>

      <p className="text-3xl text-slate-300 mt-4">
        {overs} Overs
      </p>

      <div className="mt-10 inline-block bg-slate-800 rounded-full px-8 py-3">
        <span className="text-slate-400">VS</span>
        <span className="mx-3 text-white font-bold">{bowlingTeam}</span>
      </div>

    </div>
  );
}