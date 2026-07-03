import React from "react";
import WeatherWidget from "./WeatherWidget";
import CalendarWidget from "./CalenderWidget";

const WidgetGrid = () => {
  return (
    <section className="grid grid-cols-2 gap-3 px-4 mt-3 shrink-0">
      <WeatherWidget />
      <CalendarWidget />
    </section>
  );
};

export default WidgetGrid;