import { faCaretDown, faLocationArrow } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

const LocationCard = (props) => {
    const [locationAnalysis, setLocationAnalysis] = useState([])
    const [loading, setLoading] = useState(false)

    const getLocationAnalysis = async() => {
        console.log(props.venues)
        
        setLoading(true)

        // const requestOptions = {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({
        //         locations: props.venues
        //     }),
        // };

        // try {
        //     const response = await fetch(
        //         "http://127.0.0.1:8000/api/v1/get-analysis/",
        //         requestOptions
        //     );

        //     const data = await response.json();

        //     console.log(data)

        //     if (!response.ok) {
        //         toast.error(data.message)
        //         setLocationAnalysis([])
        //         setLoading(false)
                
        //         return
        //     }
            
        //     toast.success(data.message)
            
        //     setLocationAnalysis(data.data)
            
        //     setLoading(false)
        // } catch (error) {
        //     toast.error(error.message)
        //     setLocationAnalysis([])
        //     setLoading(false)
        // }
    }

    return (
        <div key={props.idx} className='location-cards flex flex-wrap rounded-2xl bg-gray-200 overflow-hidden'>
            <div className='w-full'>
                <iframe
                    title={props.Neighborhood}
                    width="100%"
                    height="300"
                    src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&q=${props.Latitude},${props.Longitude}`}
                />
            </div>
            <div className='w-full flex flex-wrap mt-4 px-5 tracking-wide font-normal'>
                <div className='w-1/2'>
                    <p className='text-2xl'>{props.areaName[0]}</p>
                    <p>{props.areaName[1]}</p>
                </div>
                <div className="w-1/2 flex items-center justify-end">
                    <a href={`https://maps.google.com/maps?q=${props.Latitude},${props.Longitude}&hl=en;z=14&amp;output=embed`} target='_blank' rel='noreferrer'>
                        <FontAwesomeIcon className="text-xl" icon={faLocationArrow} />
                    </a>
                </div>
            </div>
            <hr className='w-full bg-gray-300 my-4 mx-2 h-0.5' />
            <div className='w-full px-5'>
                <p className='text-xl'>Top Competitors in the area:</p>
                <ul className=''>
                    {
                        props.venues?.map((venue, index) => {
                            const name = venue.name
                            if (!name) return <></>

                            return <li key={index} className='underline ml-5 text-sm text-blue-400 list-disc'><a href={`https://maps.google.com/maps/place?q=${name},${props.Neighborhood}&hl=en;z=14&amp;output=embed`} target='_blank' rel='noreferrer'>{name}</a></li>
                        })
                    }
                </ul>
            </div>
            <div className="w-full flex items-center justify-center mt-4">
                {
                    (!locationAnalysis || !locationAnalysis.length) && !loading
                        ? <p className='text-sm cursor-pointer' onClick={getLocationAnalysis}>Get Location Analysis <FontAwesomeIcon icon={faCaretDown} /></p>
                        : !!loading
                            ? <p className="text-sm">Loading...</p>
                            : <div>Reviews Analysed</div>
                }
            </div>
        </div>
    )
}

export default LocationCard