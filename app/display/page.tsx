import Header from "@/components/display/Header";
import MainScore from "@/components/display/MainScore";
import StatsGrid from "@/components/display/StatsGrid";
import PlayerCard from "@/components/display/PlayerCard";
import BowlerCard from "@/components/display/BowlerCard";
import Footer from "@/components/display/Footer";

type ScoreBoardProps = {
  battingTeam: string;
  bowlingTeam: string;
  runs: number;
  wickets: number;
  overs: string;
  status: string;
};

export default function ScoreBoard({
  battingTeam,
  bowlingTeam,
  runs,
  wickets,
  overs,
  status,
}: ScoreBoardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-8">
      <div className="max-w-7xl mx-auto rounded-3xl border border-cyan-500/20 bg-slate-900/70 backdrop-blur-xl shadow-[0_0_50px_rgba(0,255,255,0.08)] overflow-hidden">

        <Header />

        <MainScore
          battingTeam={battingTeam}
          bowlingTeam={bowlingTeam}
          runs={runs}
          wickets={wickets}
          overs={overs}
        />

        <StatsGrid
          currentRR="8.40"
          target="200"
          extras="5"
          requiredRR="9.80"
        />

        <div className="grid lg:grid-cols-3 gap-6 px-8 pb-8">
          <PlayerCard
            name="Rohit Sharma"
            runs={84}
            balls={48}
            striker
          />

          <PlayerCard
            name="Virat Kohli"
            runs={56}
            balls={34}
          />

          <BowlerCard />
        </div>

        <div className="px-8 pb-6 text-center text-green-400 font-semibold">
          {status}
        </div>

        <Footer />

      </div>
    </div>
  );
}