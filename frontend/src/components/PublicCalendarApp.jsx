import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid'; //plugin
import interactionPlugin from '@fullcalendar/interaction'; //plugin
import timeGridPlugin from '@fullcalendar/timegrid';
import { useState, useEffect } from 'react';

//Api stuff
import { getAllEventsPublic } from "../api/eventAPI";

export default function PublicCalendarApp() {
  const [event, setEvent] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
    try {
      const data = await getAllEventsPublic();
      console.log("Fetched Data", data);
      console.log("Fetched Events", data); //debug line

      const formattedEvent = data.event.map(evt => ({
        id: evt.event_id,
        title: evt.team_name,
        start: evt.start_time,
        end: evt.end_time,
        color: evt.color,
        extendedProps: {
          matchType: evt.match_type,
          userId: evt.user_id
        }
      }));
      setEvent(formattedEvent);
    } catch (error) {
      console.error("Failed to fetch events", error);
    }
  };
  fetchEvents();
  }, []);

  return (
    <div className="min-h-screen min-w-screen justify-content overflow-auto">
      <FullCalendar
        height={"auto"}
        timeZone="local" 
        events={event}
        dayMaxEventRows={3}
        nowIndicator={true}
        contentHeight={"600"}
        expandRows
        slotEventOverlap
        showNonCurrentDates={false}
        headerToolbar={{ start:"today prev next", center:"title", end:"dayGridMonth timeGridWeek timeGridDay" }}
        eventContent={(info) => <EventItem info={info} />}
        plugins={[ dayGridPlugin,timeGridPlugin,interactionPlugin ]}
        views={{
          timeGridWeek: { selectable: false },
          timeGridDay: { selectable: false },
        }}
    />
    </div>


  )
}

const EventItem = ({ info }) => {
  const { event } = info;
  return (
    <div className="text-black text-center">
      <p>{event.title}: {event.extendedProps.matchType}</p>
    </div>
  )
}