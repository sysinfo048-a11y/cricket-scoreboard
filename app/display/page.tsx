"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import ScoreBoard from "@/components/ScoreBoard";

type Match = {
  battingTeam: string;
  bowlingTeam: string;
  runs: number;
  wickets: number;
  overs: string;
  status: string;
};

export default function Display() {
  const [match, setMatch] = useState<Match | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "matches", "live"),
      (docSnap) => {
        if (docSnap.exists()) {
          setMatch(docSnap.data() as Match);
        }
      }
    );

    return () => unsubscribe();
  }, []);

  if (!match) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-950 text-white text-3xl">
        Loading...
      </div>
    );
  }

  return (
    <ScoreBoard
      battingTeam={match.battingTeam}
      bowlingTeam={match.bowlingTeam}
      runs={match.runs}
      wickets={match.wickets}
      overs={match.overs}
      status={match.status}
    />
  );
}