"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";
import ScoreBoard from "@/components/ScoreBoard";

export default function Display() {
  const [match, setMatch] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      doc(db, "matches", "live"),
      (docSnap) => {
        if (docSnap.exists()) {
          setMatch(docSnap.data());
        }
      }
    );

    return () => unsubscribe();
  }, []);

  if (!match) {
    return (
      <div className="flex items-center justify-center h-screen text-3xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-8">
      <div className="w-full max-w-5xl">
        <ScoreBoard
          battingTeam={match.battingTeam}
          bowlingTeam={match.bowlingTeam}
          runs={match.runs}
          wickets={match.wickets}
          overs={match.overs}
          status={match.status}
        />
      </div>
    </div>
  );
}