import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router'
import CardContainer from '../components/EventCardContainer';

const Events = () => {
    const [searchParams] = useSearchParams();
    
    const [eventList, setEventList] = useState([])
    const [locationList, setLocationList] = useState([])
    const [selectedLocation, setLocation] = useState(searchParams.get('location') ? searchParams.get('location') : '')
    const [pageLoaded, setPageLoaded] = useState(false)

    useEffect(()=>{
        const getEvents = async () =>{
            const response = await fetch(`/api/events/search?location=${selectedLocation}`);
            if (response.ok){
                const data = await response.json()
                setEventList(data);
            }
            setPageLoaded(true)
        }
        const getLocations = async () =>{
            const response = await fetch("/api/locations");
            if (response.ok){
                const data = await response.json()
                setLocationList(data);
            }
        }

        getEvents();
        getLocations();
    }, [])

    useEffect(()=>{
        const getEvents = async () =>{
            setPageLoaded(false)
            const response = await fetch(`/api/events/search?location_id=${selectedLocation}`);
            if (response.ok){
                const data = await response.json()
                setEventList(data);
            }
            setPageLoaded(true)
        }
        getEvents();
    }, [selectedLocation])

    return (
        <>
            <div className='searchbar'>
                Location
                <select value={selectedLocation} onChange={(e) => setLocation(e.target.value)}>
                    <option value=''>None</option>
                    {locationList.map((location) => (<option key={location.id} value={location.id}>{location.name}</option>))}
                </select>
            </div>
            
            <CardContainer
                pageLoaded={pageLoaded}
                eventList={eventList}
            />
        </>
    )
}

export default Events;