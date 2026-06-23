import { useState, useEffect } from 'react'
import CardContainer from '../components/LocationCardContainer';


const Locations = () => {
    const [locationList, setLocationList] = useState([])
    const [pageLoaded, setPageLoaded] = useState(false)

    useEffect(()=>{
        const getLocations = async () =>{
            const response = await fetch("/api/locations");
            if (response.ok){
                const data = await response.json()
                setLocationList(data);
            }
            setPageLoaded(true)
        }

        getLocations();
    }, [])

    return (
        <>
            <CardContainer
                pageLoaded={pageLoaded}
                locationList={locationList}
            />
        </>
    )
}

export default Locations;