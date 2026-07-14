import React from "react";

const StatCard = ({ title, value }) => {
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 p-6 rounded-xl border border-yellow-500/30 shadow-[0_0_25px_rgba(234,179,8,0.25)] hover:shadow-[0_0_35px_rgba(234,179,8,0.4)] hover:border-yellow-500/50 transition-all duration-300 overflow-hidden">
      {/* subtle gold glow accent in corner */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-500/10 rounded-full blur-2xl" />

      <h3 className="relative text-blue-300/70 text-sm font-medium tracking-wide uppercase">
        {title}
      </h3>
      <h2 className="relative text-3xl font-bold mt-2 bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">
        {value}
      </h2>

      {/* bottom gold divider line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-500/60 to-transparent" />
    </div>
  );
};

export default StatCard;