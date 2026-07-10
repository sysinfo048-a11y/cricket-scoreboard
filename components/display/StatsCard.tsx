type Props = {
  title: string;
  value: string;
};

export default function StatsCard({ title, value }: Props) {
  return (
    <div className="rounded-2xl bg-slate-800/70 border border-cyan-500/20 p-6 text-center hover:scale-105 transition-all duration-300">
      <p className="text-slate-400 uppercase tracking-wider text-sm">
        {title}
      </p>

      <h2 className="text-4xl font-bold text-cyan-400 mt-3">
        {value}
      </h2>
    </div>
  );
}