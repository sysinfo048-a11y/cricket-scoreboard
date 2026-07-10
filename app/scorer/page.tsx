"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, updateDoc } from "firebase/firestore";
import ScoreButtons from "@/components/ScoreButtons";

export default function Scorer() {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);

  useEffect(() => {
    const updateScore = async () => {
      try {
        await updateDoc(doc(db, "matches", "live"), {
          runs,
          wickets,
        });
      } catch (error) {
        console.error("Error updating score:", error);
      }
    };

    updateScore();
  }, [runs, wickets]);

  const handleRun = (run: number) => {
    setRuns((prev) => prev + run);
  };

  const handleWicket = () => {
    setWickets((prev) => prev + 1);
  };

  const handleReset = () => {
    setRuns(0);
    setWickets(0);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex justify-center items-center">
      <div className="bg-slate-800 rounded-3xl p-8 w-full max-w-md shadow-2xl">

        <h1 className="text-4xl font-bold text-center mb-6">
          📱 Mobile Scorer
        </h1>

        <div className="text-center mb-8">
          <div className="text-7xl font-bold">
            {runs}/{wickets}
          </div>
        </div>

        <ScoreButtons
          onRun={handleRun}
          onWicket={handleWicket}
          onReset={handleReset}
        />

      </div>
    </div>
  );
}