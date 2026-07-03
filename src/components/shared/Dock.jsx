import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaSpotify,
  FaRegCalendarAlt,
  FaRegFilePdf,
} from "react-icons/fa";
import { IoTerminal } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { MdOutlineStickyNote2 } from "react-icons/md";
import useDevice from "../../hooks/useDevice"; // Update the path as needed

const allIcons = [
  {
    icon: <FaGithub />,
    label: "GitHub",
    bg: "bg-gray-900",
    color: "text-white",
  },
  {
    icon: <IoTerminal />,
    label: "Terminal",
    bg: "bg-black",
    color: "text-green-400",
  },
  {
    icon: <FaRegCalendarAlt />,
    label: "Calendar",
    bg: "bg-red-500",
    color: "text-white",
  },
  {
    icon: <FaLinkedin />,
    label: "LinkedIn",
    bg: "bg-blue-600",
    color: "text-white",
  },
  {
    icon: <HiOutlineMail />,
    label: "Mail",
    bg: "bg-orange-500",
    color: "text-white",
  },
  {
    icon: <MdOutlineStickyNote2 />,
    label: "Notes",
    bg: "bg-yellow-400",
    color: "text-black",
  },
  {
    icon: <FaRegFilePdf />,
    label: "Resume",
    bg: "bg-red-600",
    color: "text-white",
  },
  {
    icon: <FaSpotify />,
    label: "Spotify",
    bg: "bg-green-500",
    color: "text-white",
  },
];

// Icons for different devices
const mobileIcons = allIcons.slice(0, 4);
const tabletIcons = allIcons.slice(0, 7);
const desktopIcons = allIcons;

const Dock = () => {
  const { isMobile, isTablet } = useDevice();

  const icons = isMobile
    ? mobileIcons
    : isTablet
    ? tabletIcons
    : desktopIcons;

  return (
    <div className="fixed bottom-2 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-end gap-3 rounded-3xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-2xl shadow-2xl">
        {icons.map((item, index) => (
          <button
            key={index}
            title={item.label}
            className={`group flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} shadow-lg transition-all duration-300 hover:-translate-y-3 hover:scale-125 active:scale-95`}
          >
            <span
              className={`text-3xl transition-transform duration-300 group-hover:scale-110 ${item.color}`}
            >
              {item.icon}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dock;