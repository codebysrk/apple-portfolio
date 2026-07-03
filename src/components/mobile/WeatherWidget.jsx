import React from "react";
import { IoMoon, IoSunny } from "react-icons/io5";

const WeatherWidget = () => {
  const hour = new Date().getHours();
  const isNight = hour < 6 || hour >= 19;

  return (
    <div
      className="
        h-32
        rounded-[24px]
        p-4
        bg-gradient-to-b
        from-[#0B0A1F]
        via-[#171B34]
        to-[#273452]
        text-white
        shadow-xl
        flex flex-col justify-between
        overflow-hidden
      "
    >
      <div>
        <p className="text-xs font-semibold truncate">Bawshar ↗</p>
        <h2 className="text-4xl font-light leading-none mt-0.5">23°</h2>
      </div>
      <div>
        <div className="flex items-center gap-1.5">
          {isNight ? (
            <IoMoon className="text-sm" />
          ) : (
            <IoSunny className="text-sm text-yellow-300" />
          )}
          <span className="text-xs">Mostly Clear</span>
        </div>
        <p className="text-[11px] text-gray-300 mt-0.5">H:31° L:21°</p>
      </div>
    </div>
  );
};

export default WeatherWidget;