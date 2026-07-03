import React from "react";

const AppIcon = ({ icon, label, bg, color }) => {
  return (
    <div className="flex flex-col items-center gap-1">
      <button
        className={`flex h-[52px] w-[52px] items-center justify-center rounded-[13px] ${bg} shadow-md active:scale-90 transition-transform duration-150`}
      >
        <span className={`text-xl ${color}`}>{icon}</span>
      </button>
      <span className="text-[10px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] text-center leading-tight w-[56px] truncate">
        {label}
      </span>
    </div>
  );
};

export default AppIcon;