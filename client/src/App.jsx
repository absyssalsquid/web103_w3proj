import Events from './pages/Events.jsx';
import Event from './pages/Event.jsx';
import VisualMap from './pages/VisualMap.jsx';
import Locations from './pages/Locations.jsx';
import Location from './pages/Location.jsx';

import { NavLink, useRoutes } from "react-router";

import './App.css' 

function App() {

  const outlet = useRoutes([
    {path: "/"            , element: <VisualMap/>},
    {path: "events/"      , element: <Events/>},
    {path: "event/:id"    , element: <Event/>},
    {path: "locations/"   , element: <Locations/>},
    {path: "location/:locID" , element: <Location/>},
  ]);

  return (
    <>
      <div className='navbar'>
        <NavLink to='/locations' className='navbar-logo'>Event Calendar</NavLink>
        <NavLink to='/locations' className='navlink'>Locations</NavLink>
        <NavLink to='/events'    className='navlink'>Events</NavLink>
      </div>

      <div className='page'>
        {outlet}
      </div>
      
    </>
  )
}

export default App
