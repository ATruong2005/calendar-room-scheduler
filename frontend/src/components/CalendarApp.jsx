import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid'; //plugin
import interactionPlugin from '@fullcalendar/interaction'; //plugin
import timeGridPlugin from '@fullcalendar/timegrid';
import { useState, useEffect } from 'react';

//Components
import EventModal from "../components/EventModal";

//Api stuff
import { getAllEvents, createEvent, updateEvent, deleteEvent } from "../api/eventAPI";

export default function CalendarApp() {
  const [event, setEvent] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectTime, setSelectTime] = useState(null);
  const [editEvent, setEditEvent] = useState(null);
  const colorMap = {
      sky: "#38bdf8",
      red: "#f87171", 
      green: "#4ade80",
      yellow: "#facc15"
    };

  useEffect(() => {
    const fetchEvents = async () => {
    try {
      const data = await getAllEvents();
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

  const handleTimeClick = (info) => {
    if(info.view.type !== "dayGridMonth") {
      return;
    } else {
      console.log("Clicked Date : ", info.dateStr);
      setSelectTime(info.dateStr);
      setOpen(true)
    };

  }

  const handleSelect = async (eventData) => {

    const startDateTime = new Date (`${selectTime}T${eventData.startTime}:00`);
    const endDateTime = new Date (`${selectTime}T${eventData.endTime}:00`);

    const startTime = startDateTime.toISOString();
    const endTime = endDateTime.toISOString();
    
    const color = colorMap[eventData.color] || "#38bdf8"
    console.log("Event Type: ", eventData.matchType);

    try {
      if(editEvent) {
        const updateData = {
          teamName: eventData.teamName,
          startTime: startTime,
          endTime: endTime,
          color: color,
          matchType: eventData.matchType
        };

        const response = await updateEvent(editEvent.id, updateData);

        const updatedEvent = {
          id: response.event.event_id,
          title: response.event.team_name,
          start: response.event.start_time,
          end: response.event.end_time,
          color: response.event.color,
          extendedProps: {
            matchType: response.event.match_type
          }
        };
        setEvent(event.map(e => e.id === editEvent.id ? updatedEvent : e));
      } else {
        //New Event
        const newEventData = {
          teamName: eventData.teamName,
          startTime: startTime,
          endTime: endTime,
          color: color,
          matchType: eventData.matchType
        };
        const response = await createEvent(newEventData);

        //Add the event to local state with the server-generated ID now.
        const newEvent = {
          id: response.event.event_id,
          title: response.event.team_name,
          start: response.event.start_time,
          end: response.event.end_time,
          color: response.event.color,
          extendedProps: {
            matchType: response.event.match_type
          }
        };
        setEvent([...event, newEvent]);
      }

      setEditEvent(null);
      setOpen(false);
    } catch (error) {
      console.error("Error saving event", error);
      //Add in error message to user later.
    }
  }

  const testEventClick = (info) => {
    console.log("Reclicked Event: " + info.event.title);

    const currentUserId = parseInt(localStorage.getItem("userId"));
    const eventUserId = info.event.extendedProps.userId;

    if (currentUserId ===  eventUserId) {
      setSelectTime(info.event.startStr.split("T")[0]);
      setEditEvent({
        id: info.event.id,
        title: info.event.title,
        start: info.event.startStr,
        end: info.event.endStr,
        color: info.event.color,
        extendedProps: info.event.extendedProps,
      });
      setOpen(true);
    } else {
      alert("This event does not belong to you. You are not allowed to edit/delete it.");
    }
  }

  const handleDelete = async () => {
    if (editEvent) {
      try {
        await deleteEvent(editEvent.id);

        //Delete from local storage too
        setEvent(event.filter(e => e.id !== editEvent.id));
        setEditEvent(null);
        setOpen(false);
      } catch (error) {
        console.error("Error deleting event", error);
        //Show message to user later.
      }
    }
  }

  return (
    <div className="min-h-screen min-w-screen justify-content overflow-auto">
      <FullCalendar
        height={"auto"}
        timeZone="local" 
        editable
        selectable
        events={event}
        dayMaxEventRows={3}
        nowIndicator={true}
        contentHeight={"600"}
        expandRows
        slotEventOverlap
        showNonCurrentDates={false}
        dateClick={handleTimeClick}
        eventClick={testEventClick}
        headerToolbar={{ start:"today prev next", center:"title", end:"dayGridMonth timeGridWeek timeGridDay" }}
        eventContent={(info) => <EventItem info={info} />}
        plugins={[ dayGridPlugin,timeGridPlugin,interactionPlugin ]}
        views={{
          timeGridWeek: { selectable: false },
          timeGridDay: { selectable: false },
        }}
    />
    <EventModal 
    open={open} 
    onClose={() => {setOpen(false); setEditEvent(null); }} 
    onSave={handleSelect} 
    editEvent={editEvent}
    onDelete={handleDelete}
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