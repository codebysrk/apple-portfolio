import useDevice from "./hooks/useDevice";
import MobileLayout from "./layouts/MobileLayout";
import TabletLayout from "./layouts/TabletLayout";
import DesktopLayout from "./layouts/DesktopLayout";
import Background from "./components/shared/Background";

const App = () => {
  const { isMobile, isTablet } = useDevice();

  return (
    <Background>
      {isMobile ? (
        <MobileLayout />
      ) : isTablet ? (
        <TabletLayout />
      ) : (
        <DesktopLayout />
      )}
    </Background>
  );
};

export default App;
