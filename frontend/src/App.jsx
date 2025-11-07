import './App.css'
import CalendarApp from "./components/CalendarApp";
import PublicCalendarApp from './components/PublicCalendarApp';
import Login from "./components/Login";
import { 
  BrowserRouter as Router, 
  Routes, 
  Route 
} from "react-router-dom";


function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/PublicCalendar" element={<PublicCalendarApp />}/>
        <Route path="/Calendar" element={<CalendarApp />}/>
      </Routes>
    </div>
  )
}

export default App
