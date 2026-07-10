"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (username === "admin" && password === "admin123") {
      router.push("/dashboard");
    } else {
      setError("Invalid Username or Password");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center px-6">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0891b233,transparent_70%)]"></div>

      <div className="relative w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-cyan-500/20 rounded-3xl shadow-2xl p-10">

        <div className="text-center">

          <div className="text-6xl mb-4">🏏</div>

          <h1 className="text-4xl font-black text-white">
            Cricket Scoreboard
          </h1>

          <p className="text-slate-400 mt-2">
            Professional Live Cricket Scoring System
          </p>

        </div>

        <div className="mt-10 space-y-5">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-4 text-white outline-none focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-4 text-white outline-none focus:border-cyan-400"
          />

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button
            onClick={handleLogin}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-xl transition"
          >
            LOGIN
          </button>

        </div>

        <div className="mt-10 text-center text-slate-500 text-sm">
          Version 1.0 • Cricket Scoreboard Pro
        </div>

      </div>

    </main>
  );
}