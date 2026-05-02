import { useState, useEffect, useRef } from "react";

interface CountdownTimerProps {
  targetDate?: Date;
  className?: string;
}

export const CountdownTimer = ({ targetDate, className = "" }: CountdownTimerProps) => {
  const targetRef = useRef<number | null>(null);

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    if (targetRef.current === null) {
      targetRef.current = now + 37 * 60 * 1000; // 37 minutes default
    }
    const difference = targetRef.current - now;

    if (difference <= 0) {
      return { hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center bg-card border-2 border-cta rounded-lg p-3 min-w-[70px] shadow-cta">
      <span className="text-3xl md:text-4xl font-bold text-cta">
        {String(value).padStart(2, "0")}
      </span>
      <span className="text-xs md:text-sm font-medium text-muted-foreground uppercase mt-1">
        {label}
      </span>
    </div>
  );

  return (
    <div className={`flex gap-3 justify-center ${className}`}>
      <TimeBlock value={timeLeft.hours} label="Horas" />
      <TimeBlock value={timeLeft.minutes} label="Min" />
      <TimeBlock value={timeLeft.seconds} label="Seg" />
    </div>
  );
};
