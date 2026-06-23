import Card from '/src/components/Card.jsx'

const CardContainer = ({pageLoaded, eventList}) => {
    
    let element;
    if (!pageLoaded) 
        element = (<>Loading...</>);
    else if (eventList.length == 0 ) 
        element = (<>No events.</>);
    else 
        element = (
        <div className='card-container'>
            { 
                eventList.map((event) => (
                    <Card 
                        key={event.id}
                        title={event.name}
                        start_timestamp={event.start_timestamp}
                        end_timestamp={event.end_timestamp}
                        location={event.location_name}
                        url={`/event/${event.id}`}
                        image={event.image}
                    />
                ))
            }
        </div>
    )

    return element
}

export default CardContainer;