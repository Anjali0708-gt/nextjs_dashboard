import React from "react";

const StatCard = ({ title, value }) => {
  return (
<div className="bg-white p-6 rounded-xl border border-blue-900 shadow-[0_0_18px_rgba(234,179,8,0.45)]">
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
    </div>
  );
};

export default StatCard;