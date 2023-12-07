import { useState, useEffect } from 'react'

import MapComponent from './MapComponent';
import { faBowlFood, faCutlery, faLocation, faMapPin, faPhone } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const ShowMap = (props) => {
    const [placesData, setPlacesData] = useState([])

    useEffect(() => {
        props.setOnPage(5)
    }, [props])

    const urlParams = new URLSearchParams(window.location.search);
    const textQueryParam = urlParams.get('textQuery');
    const typeRestParam = urlParams.get('typeRest');
    const searchQuery = typeRestParam + " restaurants in " + textQueryParam

    useEffect(() => {
        const fetchData = async () => {
            const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

            const requestOptions = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Goog-Api-Key': apiKey,
                    'X-Goog-FieldMask': '*',
                },
                body: JSON.stringify({
                    textQuery: searchQuery,
                }),
            };

            try {
                const response = await fetch(
                    'https://places.googleapis.com/v1/places:searchText',
                    requestOptions
                );

                if (!response.ok) {
                    console.log(response)
                    throw new Error('Network response was not ok');
                }

                const data = await response.json();
                console.log('Places Data:', data);
                setPlacesData(data)
            } catch (error) {
                console.error('Error fetching data:', error.message);
            }
        };

        fetchData();
    }, []);

    return (
        <div className='map__data-wrapper mt-16 py-6 flex flex-wrap'>
            <div className="w-3/4">
                <MapComponent initialQuery={textQueryParam} />
            </div>
            <div className="w-1/4 overflow-y-scroll h-full gap-2">
                {
                    placesData?.places?.map((place, idx) =>
                        <div key={idx} className="w-full text-white p-2 my-1 border-2">
                            <p className='text-2xl'>{place.displayName.text ? place.displayName.text : ""}</p>
                            <p><FontAwesomeIcon icon={faMapPin} /> {place.addressComponents[0].longText + ", " + place.addressComponents[1].longText}</p>
                            <p><FontAwesomeIcon icon={faCutlery} /> {place.primaryTypeDisplayName.text ? place.primaryTypeDisplayName.text : ''}</p>
                            <a href={`tel: ${+place.nationalPhoneNumber}`}><FontAwesomeIcon icon={faPhone} /> {place.nationalPhoneNumber ? place.nationalPhoneNumber : "N/A"}</a>
                        </div>
                    )
                }
            </div>
        </div>
    )
}

export default ShowMap