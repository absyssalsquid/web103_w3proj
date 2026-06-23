import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import CardContainer from '../components/EventCardContainer';
import './Location.css'

const Location = () => {
    const {locID} = useParams();

    const [locationData, setLocationData] = useState({})
    const [eventList, setEventList] = useState([])
    const [pageLoaded, setPageLoaded] = useState(false)

    useEffect(()=>{
        const getLocationData = async () =>{
            const response = await fetch(`/api/locations/${locID}`);
            if (response.ok){
                const data = await response.json()
                setLocationData(data);
            }
        }

        const getEvents = async () =>{
            const response = await fetch(`/api/events/search?location_id=${locID}`);
            if (response.ok){
                const data = await response.json()
                setEventList(data);
            }
            setPageLoaded(true)
        }

        getLocationData();
        getEvents();
    }, [])

    return (
        <>
            <div className='ribbon'>
                <img src={locationData.image}/>
                <div className='loc-details'>
                    {locationData.name}<br/>
                    {locationData.address}
                </div>
            </div>
            
            <CardContainer
                pageLoaded={pageLoaded}
                eventList={eventList}
            />
        </>
    )
}

export default Location;