import StatsCard from "./StatsCard";

type Props = {
  currentRR: string;
  target: string;
  extras: string;
  requiredRR: string;
};

export default function StatsGrid({
  currentRR,
  target,
  extras,
  requiredRR,
}: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-8 pb-8">
      <StatsCard title="Current RR" value={currentRR} />
      <StatsCard title="Target" value={target} />
      <StatsCard title="Extras" value={extras} />
      <StatsCard title="Required RR" value={requiredRR} />
    </div>
  );
}