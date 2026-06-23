import { useState, useEffect } from 'react'
import { useParams} from 'react-router'

import './Event.css'

import {formatEventTime} from '/src/utils.js'

const Event = () => {
    
    const {id} = useParams()
    const [eventData, setEventData] = useState({})
    const [pageLoaded, setPageLoaded] = useState(false)

    useEffect(()=>{
        const getEvent = async () =>{
            const response = await fetch("/api/events/"+id);
            if (response.ok){
                const data = await response.json()
                setEventData(data);
            }
            setPageLoaded(true)
        }
       
        getEvent();
    }, [])

    const isOver = (new Date() > new Date(eventData.end_timestamp));

    let element;
    if (!pageLoaded) 
        element = (<>Loading...</>);
    else if (!eventData) 
        element = (<>Could not get event.</>);
    else 
        element = (
            <div className='event-page'>
                <img className="splash" src={eventData.image}/>
                <div className='text'>
                    <div className="title">{eventData.name}</div>
                    <div className='event-details'>
                        <p>{eventData.location_name}{eventData.sublocation ? `, ${eventData.sublocation}` :''}</p>
                        <p>{eventData.location_address}</p>
                    </div>
                    <div className='event-details'>
                        <p className={isOver?'strikethrough':''}>{formatEventTime(eventData.start_timestamp, eventData.end_timestamp)}</p>
                    </div>
                    <p className='event-desc'>{eventData.description}</p>
                </div>
            <p>{eventData.desc}</p>
            </div>
        )
    return element;
}
export default Event;
