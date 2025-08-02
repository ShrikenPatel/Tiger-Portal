import { useState, useEffect, useCallback, useMemo } from 'react';
import { format, formatInTimeZone } from 'date-fns-tz';
import { Clock, MapPin } from 'lucide-react';

// Timezone data with city, timezone, and flag emoji
const TIME_ZONES = [
  // Americas
  {
    id: 'la',
    city: 'Los Angeles',
    timeZone: 'America/Los_Angeles',
    flag: '🇺🇸',
    offset: '-07:00',
  },
  {
    id: 'denver',
    city: 'Denver',
    timeZone: 'America/Denver',
    flag: '🇺🇸',
    offset: '-06:00',
  },
  {
    id: 'chicago',
    city: 'Chicago',
    timeZone: 'America/Chicago',
    flag: '🇺🇸',
    offset: '-05:00',
  },
  {
    id: 'ny',
    city: 'New York',
    timeZone: 'America/New_York',
    flag: '🇺🇸',
    offset: '-04:00',
  },
  {
    id: 'toronto',
    city: 'Toronto',
    timeZone: 'America/Toronto',
    flag: '🇨🇦',
    offset: '-04:00',
  },
  {
    id: 'santiago',
    city: 'Santiago',
    timeZone: 'America/Santiago',
    flag: '🇨🇱',
    offset: '-04:00',
  },
  {
    id: 'rio',
    city: 'Rio de Janeiro',
    timeZone: 'America/Sao_Paulo',
    flag: '🇧🇷',
    offset: '-03:00',
  },
  {
    id: 'buenos_aires',
    city: 'Buenos Aires',
    timeZone: 'America/Argentina/Buenos_Aires',
    flag: '🇦🇷',
    offset: '-03:00',
  },

  // Europe/Africa
  {
    id: 'london',
    city: 'London',
    timeZone: 'Europe/London',
    flag: '🇬🇧',
    offset: '+01:00',
  },
  {
    id: 'paris',
    city: 'Paris',
    timeZone: 'Europe/Paris',
    flag: '🇫🇷',
    offset: '+02:00',
  },
  {
    id: 'berlin',
    city: 'Berlin',
    timeZone: 'Europe/Berlin',
    flag: '🇩🇪',
    offset: '+02:00',
  },
  {
    id: 'moscow',
    city: 'Moscow',
    timeZone: 'Europe/Moscow',
    flag: '🇷🇺',
    offset: '+03:00',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    timeZone: 'Asia/Dubai',
    flag: '🇦🇪',
    offset: '+04:00',
  },
  {
    id: 'nairobi',
    city: 'Nairobi',
    timeZone: 'Africa/Nairobi',
    flag: '🇰🇪',
    offset: '+03:00',
  },
  {
    id: 'cairo',
    city: 'Cairo',
    timeZone: 'Africa/Cairo',
    flag: '🇪🇬',
    offset: '+02:00',
  },
  {
    id: 'capetown',
    city: 'Cape Town',
    timeZone: 'Africa/Johannesburg',
    flag: '🇿🇦',
    offset: '+02:00',
  },

  // Asia/Pacific
  {
    id: 'tehran',
    city: 'Tehran',
    timeZone: 'Asia/Tehran',
    flag: '🇮🇷',
    offset: '+03:30',
  },
  {
    id: 'karachi',
    city: 'Karachi',
    timeZone: 'Asia/Karachi',
    flag: '🇵🇰',
    offset: '+05:00',
  },
  {
    id: 'ahmedabad',
    city: 'Ahmedabad',
    timeZone: 'Asia/Kolkata',
    flag: '🇮🇳',
    offset: '+05:30',
  },
  {
    id: 'dhaka',
    city: 'Dhaka',
    timeZone: 'Asia/Dhaka',
    flag: '🇧🇩',
    offset: '+06:00',
  },
  {
    id: 'bangkok',
    city: 'Bangkok',
    timeZone: 'Asia/Bangkok',
    flag: '🇹🇭',
    offset: '+07:00',
  },
  {
    id: 'singapore',
    city: 'Singapore',
    timeZone: 'Asia/Singapore',
    flag: '🇸🇬',
    offset: '+08:00',
  },
  {
    id: 'beijing',
    city: 'Beijing',
    timeZone: 'Asia/Shanghai',
    flag: '🇨🇳',
    offset: '+08:00',
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    timeZone: 'Asia/Tokyo',
    flag: '🇯🇵',
    offset: '+09:00',
  },
  {
    id: 'seoul',
    city: 'Seoul',
    timeZone: 'Asia/Seoul',
    flag: '🇰🇷',
    offset: '+09:00',
  },
  {
    id: 'sydney',
    city: 'Sydney',
    timeZone: 'Australia/Sydney',
    flag: '🇦🇺',
    offset: '+10:00',
  },
  {
    id: 'auckland',
    city: 'Auckland',
    timeZone: 'Pacific/Auckland',
    flag: '🇳🇿',
    offset: '+12:00',
  }
];

const WorldClock = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);
  const [showSeconds, setShowSeconds] = useState(true);
  const [activeTimezones, setActiveTimezones] = useState(['la', 'ny', 'ahmedabad', 'tokyo']);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time based on 12/24 hour setting
  const formatTime = useCallback((date, timeZone) => {
    const formatStr = is24Hour 
      ? (showSeconds ? 'HH:mm:ss' : 'HH:mm')
      : (showSeconds ? 'h:mm:ss a' : 'h:mm a');
    
    return formatInTimeZone(date, timeZone, formatStr);
  }, [is24Hour, showSeconds]);

  // Format date with timezone offset
  const formatDate = useCallback((date, timeZone) => {
    return formatInTimeZone(date, timeZone, 'EEEE, MMMM d, yyyy');
  }, []);

  // Toggle timezone visibility
  const toggleTimezone = (id) => {
    setActiveTimezones(prev => 
      prev.includes(id)
        ? prev.filter(tz => tz !== id)
        : [...prev, id]
    );
  };

  // Get current time in a specific timezone
  const getCurrentTime = (timeZone) => {
    return {
      time: formatTime(currentTime, timeZone),
      date: formatDate(currentTime, timeZone),
      isDaytime: isDaytime(currentTime, timeZone)
    };
  };

  // Check if it's daytime in the given timezone
  const isDaytime = (date, timeZone) => {
    const hour = parseInt(formatInTimeZone(date, timeZone, 'H'), 10);
    return hour >= 6 && hour < 18; // 6 AM to 6 PM is considered daytime
  };

  // Filter and group timezones
  const filteredTimezones = useMemo(() => {
    return TIME_ZONES.filter(tz => activeTimezones.includes(tz.id));
  }, [activeTimezones]);

  // Get available timezones to add
  const availableTimezones = useMemo(() => {
    return TIME_ZONES.filter(tz => !activeTimezones.includes(tz.id));
  }, [activeTimezones]);

  // Add a new timezone
  const addTimezone = () => {
    if (availableTimezones.length === 0) return;
    
    // Add the first available timezone
    const newTimezone = availableTimezones[0];
    setActiveTimezones(prev => [...prev, newTimezone.id]);
  };

  // Loading state
  if (!TIME_ZONES.length) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-gray-800/20 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">World Clock</h1>
          <p className="text-gray-400 text-sm">
            Current time in different time zones
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIs24Hour(!is24Hour)}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
              is24Hour 
                ? 'bg-primary-500/20 text-primary-400' 
                : 'bg-background-light/10 text-gray-400 hover:bg-background-light/20'
            }`}
          >
            {is24Hour ? '24h' : '12h'}
          </button>
          <button
            onClick={() => setShowSeconds(!showSeconds)}
            className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
              showSeconds 
                ? 'bg-primary-500/20 text-primary-400' 
                : 'bg-background-light/10 text-gray-400 hover:bg-background-light/20'
            }`}
          >
            {showSeconds ? 'Hide Seconds' : 'Show Seconds'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTimezones.map(({ id, city, timeZone, flag, offset }) => {
          const { time, date, isDaytime: isDay } = getCurrentTime(timeZone);
          
          return (
            <div 
              key={id}
              className={`relative p-4 rounded-xl transition-all duration-300 ${
                isDay 
                  ? 'bg-gradient-to-br from-blue-900/30 to-blue-800/20 border border-blue-800/30'
                  : 'bg-background-light/5 border border-gray-800/50'
              }`}
            >
              <button
                onClick={() => toggleTimezone(id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-white p-1 rounded-full hover:bg-background-light/20 transition-colors"
                aria-label={`Remove ${city} from view`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">{flag}</span>
                  <h3 className="font-medium text-white">{city}</h3>
                </div>
                <span className="text-xs bg-background-light/20 text-gray-300 px-2 py-0.5 rounded-full">
                  {timeZone.split('/').pop()}
                </span>
              </div>
              
              <div className="mt-2">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-2xl font-mono font-bold text-white">
                    {time}
                  </span>
                </div>
                <div className="flex items-center space-x-2 mt-1 text-sm text-gray-400">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{offset}</span>
                  <span className="text-gray-600">•</span>
                  <span>{date}</span>
                </div>
              </div>
              
              <div className={`absolute bottom-0 left-0 right-0 h-1 ${
                isDay 
                  ? 'bg-gradient-to-r from-blue-500/50 via-blue-400/50 to-blue-500/50' 
                  : 'bg-gradient-to-r from-gray-700/50 via-gray-600/50 to-gray-700/50'
              }`}></div>
            </div>
          );
        })}
        
        {/* Add timezone button */}
        {availableTimezones.length > 0 && (
          <button
            onClick={addTimezone}
            className="flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed border-gray-700 hover:border-gray-600 transition-colors text-gray-400 hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 mb-2">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            <span className="text-sm">Add Timezone</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default WorldClock;
