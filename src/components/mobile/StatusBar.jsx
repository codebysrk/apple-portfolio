import React from "react";
import {
  IoCellular,
  IoWifi,
  IoBatteryFull,
} from "react-icons/io5";
import CurrentTime from "../shared/CurrentTime";

const StatusBar = ({ showDate = false }) => {
  return (
    <header className="flex items-center justify-between px-5 pt-3 pb-1 text-white">
      {/* Time */}
      <div className="text-base font-semibold">
        <CurrentTime showDate={showDate} />
      </div>

      {/* Right icons */}
      <div className="flex items-center gap-1.5 text-xl">
        <IoCellular />
        <IoWifi />
        <IoBatteryFull />
      </div>
    </header>
  );
};

export default StatusBar;