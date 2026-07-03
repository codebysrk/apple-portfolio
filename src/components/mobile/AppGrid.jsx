import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaSpotify,
  FaRegCalendarAlt,
  FaRegFilePdf,
} from "react-icons/fa";
import { IoTerminal, IoCamera, IoSettings } from "react-icons/io5";
import { HiOutlineMail } from "react-icons/hi";
import { MdOutlineStickyNote2, MdOutlinePhotoLibrary, MdOutlineMap } from "react-icons/md";
import { RiTwitterXLine } from "react-icons/ri";
import { BsCode } from "react-icons/bs";
import { IoGameController } from "react-icons/io5";
import AppIcon from "./AppIcon";

// 16 apps = 4×4 grid — fits nicely in flex-1 space
const appList = [
  { icon: <FaGithub />,           label: "GitHub",    bg: "bg-gray-900",                                          color: "text-white" },
  { icon: <IoTerminal />,         label: "Terminal",  bg: "bg-black",                                             color: "text-green-400" },
  { icon: <FaRegCalendarAlt />,   label: "Calendar",  bg: "bg-red-500",                                           color: "text-white" },
  { icon: <FaLinkedin />,         label: "LinkedIn",  bg: "bg-blue-600",                                          color: "text-white" },
  { icon: <HiOutlineMail />,      label: "Mail",      bg: "bg-orange-500",                                        color: "text-white" },
  { icon: <MdOutlineStickyNote2 />,label: "Notes",    bg: "bg-yellow-400",                                        color: "text-black" },
  { icon: <FaRegFilePdf />,       label: "Resume",    bg: "bg-red-600",                                           color: "text-white" },
  { icon: <FaSpotify />,          label: "Spotify",   bg: "bg-green-500",                                         color: "text-white" },
  { icon: <IoCamera />,           label: "Camera",    bg: "bg-gradient-to-br from-gray-700 to-gray-900",          color: "text-white" },
  { icon: <MdOutlinePhotoLibrary />,label: "Photos",  bg: "bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400", color: "text-white" },
  { icon: <MdOutlineMap />,       label: "Maps",      bg: "bg-green-600",                                         color: "text-white" },
  { icon: <RiTwitterXLine />,     label: "X",         bg: "bg-black",                                             color: "text-white" },
  { icon: <BsCode />,             label: "VSCode",    bg: "bg-blue-700",                                          color: "text-white" },
  { icon: <IoSettings />,         label: "Settings",  bg: "bg-gray-500",                                          color: "text-white" },
  { icon: <IoGameController />,   label: "Games",     bg: "bg-gradient-to-br from-purple-600 to-indigo-600",      color: "text-white" },
];

const AppGrid = () => {
  return (
    <section className="flex-1 min-h-0 grid grid-cols-4 content-evenly gap-x-3 px-4 mt-4">
      {appList.map((app, index) => (
        <div key={index} className="flex justify-center">
          <AppIcon {...app} />
        </div>
      ))}
    </section>
  );
};

export default AppGrid;