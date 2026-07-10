"use client";

import { Trophy, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Header() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex justify-between items-center px-10 py-6 border-b border-cyan-500/20"
    >
      {/* Left */}
      <div className="flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/30">
          <Trophy className="text-cyan-400" size={34} />
        </div>

        <div>
          <h1 className="text-3xl font-extrabold tracking-wide">
            CRICKET SCOREBOARD
          </h1>

          <div className="flex items-center gap-2 text-slate-400 mt-1">
            <MapPin size={16} />
            <span>Live Match Display</span>
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-8">

        <div className="flex items-center gap-2 bg-red-600/20 border border-red-500 px-5 py-2 rounded-full">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-ping absolute"></div>
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span className="font-bold text-red-400">LIVE</span>
        </div>

        <div className="text-right">
          <p className="text-slate-400 text-sm">
            LOCAL TIME
          </p>

          <h2 className="text-2xl font-bold text-cyan-400">
            {time}
          </h2>
        </div>

      </div>
    </motion.div>
  );
}