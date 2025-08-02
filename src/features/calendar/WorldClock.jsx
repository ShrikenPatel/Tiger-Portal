import { useState, useEffect } from 'react';
import { Clock, Globe } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";

const timeZones = [
  { id: 'la', name: 'Los Angeles', timeZone: 'America/Los_Angeles' },
  { id: 'ny', name: 'New York', timeZone: 'America/New_York' },
  { id: 'ahmedabad', name: 'Ahmedabad', timeZone: 'Asia/Kolkata' },
  { id: 'tokyo', name: 'Tokyo', timeZone: 'Asia/Tokyo' },
];

const formatTime = (date, timeZone) => {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
};

const WorldClock = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-primary-500" />
          <span>World Clock</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {timeZones.map(({ id, name, timeZone }) => (
            <div key={id} className="flex items-center justify-between">
              <div>
                <p className="font-medium">{name}</p>
                <p className="text-sm text-muted-foreground">{timeZone.split('/')[1]}</p>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="font-mono">
                  {formatTime(currentTime, timeZone)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default WorldClock;
