import React from "react";
import Dock from "../components/shared/Dock";
import AppGrid from "../components/mobile/AppGrid";
import StatusBar from "../components/mobile/StatusBar";
import WidgetGrid from "../components/mobile/WidgetGrid";
import PageIndicator from "../components/mobile/PageIndicator";

const MobileLayout = () => {
  return (
    <div className="h-screen w-full overflow-hidden flex flex-col select-none">
      {/* Status Bar */}
      <StatusBar showDate={false} />

      {/* Widget Row */}
      <WidgetGrid />

      {/* App Icons — takes all remaining space */}
      <AppGrid />

      {/* Page dots */}
      <PageIndicator totalPages={2} currentPage={0} />

      {/* Bottom spacer for Dock */}
      <div className="h-24 shrink-0" />

      {/* Dock (fixed positioned, not in flow) */}
      <Dock />
    </div>
  );
};

export default MobileLayout;
