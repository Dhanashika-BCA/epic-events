import React from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid'; 
import interactionPlugin from '@fullcalendar/interaction';

function CalendarComponent() {
  const handleDateClick = (arg) => {
    alert(arg.dateStr);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="p-4 bg-[#EA580C] text-white shadow-lg rounded mt-5">
        <p className="text-xl font-semibold text-white text-center">Upcoming Events</p>
      </div>
      <div className="p-4 bg-white shadow-lg rounded-2xl">
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          weekends={true}
          events={[
            { title: 'Event 1', date: '2025-10-01' },
            { title: 'Event 2', date: '2025-10-05' }
          ]}
          dateClick={handleDateClick}
          selectable={true}
          height="auto"
        />
      </div>
    </div>
  );
}

export default CalendarComponent;
