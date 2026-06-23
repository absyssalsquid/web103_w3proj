import Card from '/src/components/Card.jsx'

const CardContainer = ({pageLoaded, locationList}) => {
    
    let element;
    if (!pageLoaded) 
        element = (<>Loading...</>);
    else if (locationList.length == 0 ) 
        element = (<>No events.</>);
    else 
        element = (
        <div className='card-container'>
            { 
                locationList.map((location) => (
                    <Card 
                        key={location.id}
                        title={location.name}
                        location={location.address}
                        url={`/location/${location.id}`}
                        image={location.image}
                    />
                ))
            }
        </div>
    )

    return element
}

export default CardContainer;