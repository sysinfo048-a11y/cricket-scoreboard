"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function Admin() {
  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [overs, setOvers] = useState("20");

  async function startMatch() {
    await setDoc(doc(db, "matches", "live"), {
      battingTeam: teamA,
      bowlingTeam: teamB,
      runs: 0,
      wickets: 0,
      overs: "0.0",
      totalOvers: overs,
      status: "Live",
    });

    alert("Match Created Successfully!");
  }

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "Arial" }}>
      <h1>🏏 Create Match</h1>

      <input
        placeholder="Batting Team"
        value={teamA}
        onChange={(e) => setTeamA(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <input
        placeholder="Bowling Team"
        value={teamB}
        onChange={(e) => setTeamB(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <input
        placeholder="Overs"
        value={overs}
        onChange={(e) => setOvers(e.target.value)}
        style={{ width: "100%", padding: 10, marginBottom: 20 }}
      />

      <button
        onClick={startMatch}
        style={{
          width: "100%",
          padding: 12,
          fontSize: 18,
          cursor: "pointer",
        }}
      >
        Start Match
      </button>
    </div>
  );
}