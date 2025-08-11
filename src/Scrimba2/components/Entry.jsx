import marker from '../images/marker.png'

export default function Entry(firstEntry){
    return(
        <article className="journal-entry">
            <div className="main-img-container">
            <img className="main-img" src={firstEntry.img.src} alt={firstEntry.img.alt} />
            </div>
            <div className='info-container'>
                <img className='marker' src={marker} alt="map icon" />
                <span className="country">{firstEntry.country}</span>
                <a href={firstEntry.googleMapsLink}>View on google maps.</a>
                <h2 className='entry-title'>{firstEntry.title}</h2>
                <p className='trip-dates'>{firstEntry.dates}</p>
                <p className='entry-text'>{firstEntry.text}</p>
            </div>
        </article>   )
}

