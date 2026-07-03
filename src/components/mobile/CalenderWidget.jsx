import React from "react";

const CalendarWidget = () => {
  const now = new Date();
  const dayName = now.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase();
  const dayNum = now.getDate();
  const monthName = now.toLocaleDateString("en-US", { month: "short" });

  return (
    <div className="h-32 rounded-[24px] bg-[#1F1F22] p-4 text-white flex flex-col justify-between overflow-hidden">
      <div>
        <p className="text-red-500 font-semibold tracking-wider text-[10px]">{dayName}</p>
        <h2 className="text-4xl font-light leading-none mt-0.5">{dayNum}</h2>
      </div>
      <div className="rounded-lg bg-[#3A1622] px-2 py-1.5">
        <p className="text-[11px] text-red-400 font-medium leading-tight">Weekly Dev Meeting</p>
        <p className="text-[10px] text-gray-300 mt-0.5">1–2 PM · {monthName}</p>
      </div>
    </div>
  );
};

export default CalendarWidget;