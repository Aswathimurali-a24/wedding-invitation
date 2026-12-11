import React, { useEffect, useState } from 'react';
import { WEDDING_DATA } from '../data/weddingData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

function SacredPadmaMedallion({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
        <svg
          viewBox="0 0 140 140"
          className="w-full h-full block"
          fill="none"
          aria-hidden="true"
        >
          {/* Traditional Hindu Rangoli / Padma Lotus Petals */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <g key={angle} transform={`rotate(${angle} 70 70)`}>
              <path
                d="M70 7 C64 14, 65 22, 70 27 C75 22, 76 14, 70 7 Z"
                fill={i % 2 === 0 ? '#D48817' : '#B3261E'}
                fillOpacity="0.82"
                stroke="#E9B44C"
                strokeWidth="0.8"
              />
            </g>
          ))}
          <circle
            cx="70"
            cy="70"
            r="45"
            fill="#FBF1DA"
            stroke="#E9B44C"
            strokeWidth="2.5"
          />
          <circle
            cx="70"
            cy="70"
            r="39"
            stroke="#B3261E"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
        </svg>

        <span className="absolute font-[var(--font-display)] font-bold text-3xl sm:text-4xl text-[#7C151B] tabular-nums tracking-tight">
          {value}
        </span>
      </div>

      <span className="mt-2 font-serif italic text-base sm:text-lg text-[#FBF1DA] tracking-wide">
        {label}
      </span>
    </div>
  );
}

export function CountdownStrip() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(WEDDING_DATA.dateISO)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(WEDDING_DATA.dateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.isPast) {
    return (
      <div className="py-7 border-y border-[#E9B44C]/60 bg-[#560D12] text-center rounded-sm">
        <p className="font-[var(--font-display)] font-bold text-2xl text-[#E9B44C]">
          Celebrating the union of Dr. Jothika.M &amp; Hariharan.V.T
        </p>
      </div>
    );
  }

  const units = [
    {
      id: 'days',
      value: String(timeLeft.days).padStart(2, '0'),
      label: 'Days',
    },
    {
      id: 'hours',
      value: String(timeLeft.hours).padStart(2, '0'),
      label: 'Hours',
    },
    {
      id: 'minutes',
      value: String(timeLeft.minutes).padStart(2, '0'),
      label: 'Minutes',
    },
    {
      id: 'seconds',
      value: String(timeLeft.seconds).padStart(2, '0'),
      label: 'Seconds',
    },
  ];

  return (
    <div
      className="bg-[#560D12]/95 border-2 border-[#E9B44C] rounded-sm px-4 sm:px-8 py-7 shadow-xl"
      aria-label="Countdown to the Muhurtham"
    >
      <div className="text-center mb-5">
        <p className="text-xs tracking-widest uppercase text-[#E9B44C] font-semibold">
          Countdown to Shubha Muhurtham · 31 January 2027
        </p>
      </div>

      <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-5 justify-items-center">
        {units.map((unit) => (
          <SacredPadmaMedallion
            key={unit.id}
            value={unit.value}
            label={unit.label}
          />
        ))}
      </div>
    </div>
  );
}
