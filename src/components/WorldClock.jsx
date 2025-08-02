import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const timeZones = [
  { id: 'et', label: 'ET', timeZone: 'America/New_York' },
  { id: 'ct', label: 'CT', timeZone: 'America/Chicago' },
  { id: 'pt', label: 'PT', timeZone: 'America/Los_Angeles' },
  { id: 'gmt', label: 'GMT', timeZone: 'Europe/London' },
  { id: 'ist', label: 'IST', timeZone: 'Asia/Kolkata' },
];

const formatTime = (date, timeZone) => {
  return date.toLocaleTimeString('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export default function WorldClock() {
  const [time, setTime] = useState(new Date());
  const [activeZone, setActiveZone] = useState('et');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const activeTimeZone = timeZones.find(tz => tz.id === activeZone);
  const activeTime = formatTime(time, activeTimeZone.timeZone);

  return (
    <div className="bg-background-darker rounded-lg p-4">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-primary-500" />
        <h3 className="text-lg font-medium">World Clock</h3>
      </div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl font-bold">
          {activeTime}
        </div>
        <div className="text-sm text-text-light">
          {activeTimeZone.label}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap">
        {timeZones.map((tz) => (
          <button
            key={tz.id}
            onClick={() => setActiveZone(tz.id)}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              activeZone === tz.id
                ? 'bg-primary-500 text-white'
                : 'bg-background-light hover:bg-background' 
            }`}
          >
            {tz.label}
          </button>
        ))}
      </div>
    </div>
  );
}
