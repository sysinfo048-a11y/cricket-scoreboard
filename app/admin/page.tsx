"use client";

import { useEffect, useState } from "react";
import { auth, googleProvider, db } from "@/lib/firebase";
import {
  signInWithPopup,
  onAuthStateChanged,
  signOut,
  User,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);

  const [teamA, setTeamA] = useState("");
  const [teamB, setTeamB] = useState("");
  const [overs, setOvers] = useState("20");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  async function googleLogin() {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error(error);
      alert("Google Sign-In Failed");
    }
  }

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

    alert("🏏 Match Created Successfully!");
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="bg-slate-900 p-10 rounded-2xl shadow-xl text-center w-[400px]">
          <h1 className="text-3xl font-bold text-white mb-6">
            Admin Login
          </h1>

          <p className="text-gray-400 mb-8">
            Sign in with your Google account to continue.
          </p>

          <button
            onClick={googleLogin}
            className="w-full bg-white text-black py-3 rounded-xl font-bold hover:bg-gray-200 transition"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto mt-10 bg-white rounded-2xl shadow-xl p-8">

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            🏏 Create Match
          </h1>

          <p className="text-gray-600">
            Welcome {user.displayName}
          </p>
        </div>

        <button
          onClick={() => signOut(auth)}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      <input
        placeholder="Batting Team"
        value={teamA}
        onChange={(e) => setTeamA(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4"
      />

      <input
        placeholder="Bowling Team"
        value={teamB}
        onChange={(e) => setTeamB(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4"
      />

      <input
        placeholder="Overs"
        value={overs}
        onChange={(e) => setOvers(e.target.value)}
        className="w-full border p-3 rounded-lg mb-6"
      />

      <button
        onClick={startMatch}
        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold text-lg"
      >
        Start Match
      </button>
    </div>
  );
}