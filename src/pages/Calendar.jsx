import { useState } from 'react';
import { format, addMonths, subMonths, isSameMonth, isSameDay, isToday, isWeekend } from 'date-fns';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

// US Holidays for the current year
const getHolidays = (year) => {
  return [
    { date: new Date(year, 0, 1), name: "New Year's Day" },
    { date: new Date(year, 0, 15), name: "Martin Luther King Jr. Day" },
    { date: new Date(year, 1, 19), name: "Presidents' Day" },
    { date: new Date(year, 4, 27), name: "Memorial Day" },
    { date: new Date(year, 5, 19), name: "Juneteenth" },
    { date: new Date(year, 6, 4), name: "Independence Day" },
    { date: new Date(year, 8, 2), name: "Labor Day" },
    { date: new Date(year, 9, 14), name: "Columbus Day" },
    { date: new Date(year, 10, 11), name: "Veterans Day" },
    { date: new Date(year, 10, 28), name: "Thanksgiving" },
    { date: new Date(year, 11, 25), name: "Christmas Day" },
  ];
};

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const holidays = getHolidays(currentDate.getFullYear());

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={goToToday}>
            Today
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={prevMonth}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-lg font-semibold">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
          <Button variant="ghost" size="icon" onClick={nextMonth}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="w-20"></div> {/* Spacer for alignment */}
      </div>
    );
  };

  const renderDays = () => {
    const days = [];
    const dateFormat = 'EEE';
    const startDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startDate);
      day.setDate(day.getDate() + i - startDate.getDay());
      days.push(
        <div key={i} className="text-center text-sm font-medium text-muted-foreground py-2">
          {format(day, dateFormat)}
        </div>
      );
    }

    return <div className="grid grid-cols-7 mb-2">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(monthStart);
    startDate.setDate(startDate.getDate() - startDate.getDay());
    const endDate = new Date(monthEnd);
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = '';

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = new Date(day);
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isSelected = isSameDay(day, selectedDate);
        const isDayToday = isToday(day);
        const isWeekendDay = isWeekend(day);
        
        const dayHolidays = holidays.filter(holiday => 
          isSameDay(holiday.date, day)
        );

        days.push(
          <div
            key={day.toString()}
            className={`
              relative p-2 h-24 border border-border/50 overflow-hidden
              ${isCurrentMonth ? 'bg-background' : 'bg-background-darker/50 text-muted-foreground'}
              ${isSelected ? 'ring-2 ring-primary-500 z-10' : ''}
              ${isWeekendDay ? 'bg-background-light/10' : ''}
            `}
            onClick={() => setSelectedDate(cloneDay)}
          >
            <div className="flex justify-between items-start">
              <span className={`
                flex items-center justify-center w-6 h-6 rounded-full text-sm
                ${isDayToday ? 'bg-primary-500 text-white' : ''}
                ${isSelected && !isDayToday ? 'text-primary-500 font-medium' : ''}
              `}>
                {formattedDate}
              </span>
              {dayHolidays.length > 0 && (
                <span className="text-xs px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400">
                  {dayHolidays[0].name.split(' ')[0]}
                </span>
              )}
            </div>
            
            {dayHolidays.length > 0 && (
              <div className="mt-1 space-y-1 max-h-16 overflow-y-auto">
                {dayHolidays.map((holiday, idx) => (
                  <div 
                    key={idx} 
                    className="text-xs px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 truncate"
                    title={holiday.name}
                  >
                    {holiday.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
        day.setDate(day.getDate() + 1);
      }
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7">
          {days}
        </div>
      );
      days = [];
    }
    return <div className="space-y-px">{rows}</div>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Calendar</h1>
      </div>
      
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary-500" />
              <span>Calendar</span>
            </CardTitle>
            <Button variant="outline" size="sm" onClick={goToToday}>
              Today
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {renderHeader()}
          {renderDays()}
          <div className="border rounded-lg overflow-hidden">
            {renderCells()}
          </div>
          
          <div className="mt-4 pt-4 border-t border-border/50">
            <h3 className="text-sm font-medium mb-2">Upcoming Holidays</h3>
            <div className="space-y-2">
              {holidays
                .filter(holiday => holiday.date >= new Date())
                .sort((a, b) => a.date - b.date)
                .slice(0, 3)
                .map((holiday, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-background-light/10">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-500/10 flex flex-col items-center justify-center">
                      <div className="text-xs text-primary-400">
                        {format(holiday.date, 'MMM')}
                      </div>
                      <div className="text-lg font-medium text-primary-500">
                        {format(holiday.date, 'd')}
                      </div>
                    </div>
                    <div>
                      <p className="font-medium">{holiday.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(holiday.date, 'EEEE, MMMM d, yyyy')}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Calendar;
