import WorldClock from './WorldClock';

const Calendar = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Calendar</h2>
          <p className="text-muted-foreground">
            View and manage your schedule
          </p>
        </div>
      </div>
      
      <div className="grid gap-6">
        <WorldClock />
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <h3 className="text-lg font-medium mb-4">Upcoming Events</h3>
          <p className="text-muted-foreground">Calendar integration coming soon.</p>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
