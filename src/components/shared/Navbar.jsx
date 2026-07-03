import React from "react";
import { FaApple, FaWifi } from "react-icons/fa";
import { IoBatteryFull } from "react-icons/io5";
import { BsVolumeUpFill } from "react-icons/bs";
import CurrentTime from "./CurrentTime";

const leftItems = [
  { icon: <FaApple />, label: "Shahrukh Khan" },
  { label: "File" },
  { label: "Edit" },
  { label: "View" },
  { label: "Go" },
  { label: "Window" },
  { label: "Help" },
];

const rightItems = [
  { icon: <FaWifi /> },
  { icon: <BsVolumeUpFill /> },
  { icon: <IoBatteryFull /> },
];

const Navbar = () => {
  return (
    <nav className="fixed top-0 z-50 flex h-8 w-full items-center justify-between bg-black/30 px-4 text-sm text-white backdrop-blur-xl">
      {/* Left */}
      <div className="flex items-center gap-4">
        {leftItems.map((item, index) => (
          <div
            key={index}
            className="flex cursor-pointer items-center gap-1 rounded px-2 py-1 hover:bg-white/10"
          >
            {item.icon && <span className="text-lg">{item.icon}</span>}
            {item.label && <span>{item.label}</span>}
          </div>
        ))}
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        {rightItems.map((item, index) => (
          <div
            key={index}
            className="cursor-pointer text-lg hover:text-gray-300"
          >
            {item.icon}
          </div>
        ))}

        <CurrentTime />
      </div>
    </nav>
  );
};

export default Navbar;
