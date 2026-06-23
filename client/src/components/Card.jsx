import './Card.css'
import {formatEventTime, eventCountdown} from '/src/utils.js'

const Card = (props) => {
    const countdown = eventCountdown(props.start_timestamp, props.end_timestamp);
    
    return (
        <div className="Card">
            <img src={props.image}/>
            <div className="text">
                <a href={props.url} className="title">
                    {props.title}
                </a>
                <p>{props.location}</p>
                {props.start_timestamp &&
                    (<p>
                        <span className={countdown ? '' : 'strikethrough'}>{formatEventTime(props.start_timestamp, props.end_timestamp)}</span> 
                        <span className='countdown'>{countdown!='' && ` (${countdown})`}</span>
                    </p>)
                }
                
                <p>{props.desc}</p>
            </div>
        </div>
    )
}

export default Card;