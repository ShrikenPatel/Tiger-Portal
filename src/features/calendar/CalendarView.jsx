import { useState } from 'react';

export function CalendarView() {
  const [currentDate] = useState(new Date().toISOString().split('T')[0]);
  
  return (
    <div className="max-w-4xl mx-auto p-6 text-white">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Calendar</h1>
      </div>
      
      <div className="bg-gray-800 rounded-lg p-4 mb-4">
        <div className="text-center p-4">
          <p className="text-gray-300">Calendar is loading...</p>
          <p className="text-sm text-gray-500 mt-2">Current date: {currentDate}</p>
        </div>
      </div>
    </div>
  );
}
