import React, { useEffect, useState } from "react";

interface CounterDownProps {
  finalDate: string | Date; // Pode ser uma string ISO ou um objeto Date
}

const CounterDown: React.FC<CounterDownProps> = ({ finalDate }) => {
  const calculateTimeLeft = () => {
    const end = new Date(finalDate).getTime();
    const now = new Date().getTime();
    const difference = end - now;

    if (difference <= 0) {
      return { hours: "00", minutes: "00", seconds: "00" };
    }

    const hours = String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    const minutes = String(Math.floor((difference / (1000 * 60)) % 60)).padStart(2, "0");
    const seconds = String(Math.floor((difference / 1000) % 60)).padStart(2, "0");

    return { hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval); // limpa o intervalo ao desmontar
  }, [finalDate]);

  return (
    <div className="c-cePzfg">
      <div className="c-vJSeU">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx={12} cy={12} r={3} />
        </svg>{" "}
        Fique de olho, a oferta termina em:
      </div>
      <div className="c-rcfZw">
        <div className="c-fTBWIQ">
          <div className="c-lhAdbH">{timeLeft.hours}</div>
          <div className="c-bgEioE">HORAS</div>
        </div>
        <div className="c-cdZtuX">:</div>
        <div className="c-fTBWIQ">
          <div className="c-lhAdbH">{timeLeft.minutes}</div>
          <div className="c-bgEioE">MIN</div>
        </div>
        <div className="c-cdZtuX">:</div>
        <div className="c-fTBWIQ">
          <div className="c-lhAdbH">{timeLeft.seconds}</div>
          <div className="c-bgEioE">SEG</div>
        </div>
      </div>
    </div>
  );
};

export default CounterDown;
