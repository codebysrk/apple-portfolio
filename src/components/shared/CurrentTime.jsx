import React, { useEffect, useState } from "react";

const CurrentTime = ({ showDate = true }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const formattedDate = currentTime.toLocaleDateString([], {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="font-semibold text-white">
      {showDate ? (
        <span className="text-sm">
          {formattedDate} · {formattedTime}
        </span>
      ) : (
        <span className="text-base">{formattedTime}</span>
      )}
    </div>
  );
};

export default CurrentTime;