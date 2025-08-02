import React, { useState, useEffect } from 'react';

// Function to get holidays for a specific year with timezone handling
const getHolidaysForYear = (year) => {
  // Helper to create date string in YYYY-MM-DD format with timezone handling
  const createDateStr = (year, month, day) => {
    // Create date in local timezone
    const date = new Date(year, month, day);
    // Convert to YYYY-MM-DD in local time
    const pad = n => n < 10 ? `0${n}` : n;
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  };

  // Fixed date holidays
  const fixedHolidays = [
    { month: 0, day: 1, name: "New Year's Day" },
    { month: 6, day: 4, name: 'Independence Day' },
    { month: 11, day: 25, name: 'Christmas Day' },
    { month: 10, day: 11, name: 'Veterans Day' },
  ];

  // Floating holidays (third Monday in January, etc.)
  const getNthDayOfMonth = (year, month, dayOfWeek, n) => {
    let date = new Date(year, month, 1);
    // Find first occurrence of the day
    while (date.getDay() !== dayOfWeek) {
      date.setDate(date.getDate() + 1);
    }
    // Add weeks to get to nth occurrence
    date.setDate(date.getDate() + (n - 1) * 7);
    return date.getDate();
  };

  const floatingHolidays = [
    { 
      month: 0, 
      day: getNthDayOfMonth(year, 0, 1, 3), 
      name: 'Martin Luther King Jr. Day' 
    },
    { 
      month: 1, 
      day: getNthDayOfMonth(year, 1, 1, 3), 
      name: "Presidents' Day" 
    },
    {
      month: 4,
      day: (() => {
        // Last Monday in May
        const lastDay = new Date(year, 5, 0); // Last day of May
        const lastMonday = lastDay.getDate() - ((lastDay.getDay() - 1 + 7) % 7);
        return lastMonday;
      })(),
      name: 'Memorial Day'
    },
    {
      month: 8,
      day: getNthDayOfMonth(year, 8, 1, 1), // First Monday in September
      name: 'Labor Day'
    },
    {
      month: 9,
      day: getNthDayOfMonth(year, 9, 1, 2), // Second Monday in October
      name: 'Columbus Day'
    },
    {
      month: 10,
      day: (() => {
        // Fourth Thursday in November
        const date = new Date(year, 10, 1);
        let count = 0;
        while (count < 4) {
          if (date.getDay() === 4) count++;
          if (count === 4) break;
          date.setDate(date.getDate() + 1);
        }
        return date.getDate();
      })(),
      name: 'Thanksgiving Day'
    },
  ];

  // Combine all holidays
  const allHolidays = [
    ...fixedHolidays.map(h => ({
      date: createDateStr(year, h.month, h.day),
      name: h.name
    })),
    ...floatingHolidays.map(h => ({
      date: createDateStr(year, h.month, h.day),
      name: h.name
    }))
  ];

  return allHolidays;
};

// Get holidays for the current year
const HOLIDAYS = getHolidaysForYear(new Date().getFullYear());

// Helper function to format date as YYYY-MM-DD
const formatDateKey = (date) => {
  return date.toISOString().split('T')[0];
};

export function SimpleCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [view, setView] = useState('month');
  const [error, setError] = useState(null);

  // Get the days in the current month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get the first day of the month (0-6, where 0 is Sunday)
  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  // Generate the calendar days for the current month view
  const generateDays = () => {
    try {
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();
      const daysInMonth = getDaysInMonth(year, month);
      const firstDay = getFirstDayOfMonth(year, month);
      
      // Get holidays for the current year and month
      const currentYearHolidays = getHolidaysForYear(year);
      
      const days = [];
      
      // Add empty cells for days before the first day of the month
      for (let i = 0; i < firstDay; i++) {
        days.push({ day: null, date: null });
      }
      
      // Add all days of the month
      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dateKey = formatDateKey(date);
        const isToday = formatDateKey(new Date()) === dateKey;
        const isSelected = formatDateKey(selectedDate) === dateKey;
        const holiday = currentYearHolidays.find(h => h.date === dateKey);
        
        days.push({
          day,
          date,
          isToday,
          isSelected,
          isHoliday: !!holiday,
          holidayName: holiday?.name
        });
      }
      
      return days;
    } catch (error) {
      console.error('Error generating calendar days:', error);
      return [];
    }
  };

  // Navigation functions
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const selectDate = (day) => {
    if (!day) return;
    setSelectedDate(day.date);
  };

  // Get holidays for the selected date
  const getSelectedDateHolidays = () => {
    try {
      const dateKey = formatDateKey(selectedDate);
      const holidays = getHolidaysForYear(selectedDate.getFullYear());
      return holidays.filter(holiday => holiday.date === dateKey);
    } catch (error) {
      console.error('Error getting selected date holidays:', error);
      return [];
    }
  };

  // Weekday names
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Month names
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const days = generateDays();
  const selectedHolidays = getSelectedDateHolidays();

  try {
    return (
      <div className="max-w-4xl mx-auto p-4 md:p-6 text-white">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold">Calendar</h1>
          
          {/* Month Navigation */}
          <div className="flex items-center gap-4">
            <button 
              onClick={prevMonth}
              className="p-2 rounded-full hover:bg-gray-700 transition-colors"
              aria-label="Previous month"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            
            <h2 className="text-xl font-semibold">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            
            <button 
              onClick={nextMonth}
              className="p-2 rounded-full hover:bg-gray-700 transition-colors"
              aria-label="Next month"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-gray-800 rounded-lg p-4 mb-6">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {weekDays.map(day => (
              <div key={day} className="text-center text-sm font-medium text-gray-400 py-2">
                {day}
              </div>
            ))}
          </div>
          
          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              if (!day.day) {
                return <div key={`empty-${index}`} className="h-12"></div>;
              }
              
              return (
                <button
                  key={index}
                  onClick={() => selectDate(day)}
                  className={`
                    relative h-12 flex items-center justify-center rounded-md transition-colors
                    ${day.isSelected 
                      ? 'bg-blue-600 text-white' 
                      : day.isToday 
                        ? 'bg-blue-900/30 text-blue-100' 
                        : 'hover:bg-gray-700'}
                    ${day.isHoliday ? 'border-t-2 border-red-500' : ''}
                  `}
                  aria-label={`${day.day} ${monthNames[day.date.getMonth()]}${day.isHoliday ? `, ${day.holidayName}` : ''}`}
                >
                  <span className={`
                    ${day.isSelected ? 'font-bold' : ''}
                  `}>
                    {day.day}
                  </span>
                  
                  {day.isHoliday && !day.isSelected && (
                    <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Details */}
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">
            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </h3>
          
          {selectedDate.toDateString() === new Date().toDateString() && (
            <div className="mb-4 p-3 bg-blue-900/20 text-blue-200 rounded-md flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              Today
            </div>
          )}
          
          {selectedHolidays.length > 0 ? (
            <div className="space-y-2">
              <h4 className="text-sm font-medium text-gray-400 mb-2">Holidays:</h4>
              {selectedHolidays.map((holiday, index) => (
                <div key={index} className="flex items-center p-3 bg-red-900/20 text-red-200 rounded-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  {holiday.name}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No holidays or events scheduled for this day.</p>
          )}
        </div>
      </div>
    );
  } catch (err) {
    console.error('Error in Calendar:', err);
    setError(err);
    
    // Show error UI
    return (
      <div className="max-w-4xl mx-auto p-6 text-white">
        <div className="bg-red-900/20 border border-red-500 text-red-200 p-4 rounded-lg">
          <h2 className="text-xl font-bold mb-2">Calendar Error</h2>
          <p className="mb-2">Something went wrong while loading the calendar.</p>
          <details className="text-sm">
            <summary className="cursor-pointer">Show error details</summary>
            <pre className="mt-2 p-2 bg-black/30 rounded overflow-auto">
              {error?.toString() || 'No error details available'}
            </pre>
          </details>
        </div>
      </div>
    );
  }
}

export default SimpleCalendar;
