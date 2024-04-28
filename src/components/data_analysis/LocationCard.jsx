import { faCaretRight, faLocationArrow } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useState } from "react"
import toast from "react-hot-toast"
import ReviewAnalysis from "./ReviewAnalysis"

const LocationCard = (props) => {
    const [locationAnalysis, setLocationAnalysis] = useState([])
    // testing data
    /*
        [
            {
                "name": "The Chocolate Heaven",
                "overall_scores": {
                    "Food": 0.8658,
                    "Service": 0.8658,
                    "Ambiance": 0.6115796296296296,
                    "Value for Money": 0.55724,
                    "Cleanliness": 0.6355851851851851,
                    "Wait": 0,
                    "Accessibility": 0.6663833333333334,
                    "Atmosphere": 0.5076187142857143,
                    "Variety": 0.8658,
                    "Experience": 0.6713416666666667
                },
                "top_words": [
                    "experience",
                    "service",
                    "shakes",
                    "swings",
                    "pasta",
                    "hot chocolate",
                    "bread",
                    "price",
                    "fries",
                    "risotto"
                ]
            },
            {
                "name": "Prithvi Cafe",
                "overall_scores": {
                    "Food": -0.8992,
                    "Service": 0.5859,
                    "Ambiance": 0.400451,
                    "Value for Money": 0.4143071428571429,
                    "Cleanliness": 0.43129583333333327,
                    "Wait": 0,
                    "Accessibility": 0.374899074074074,
                    "Atmosphere": 0.3454775,
                    "Variety": -0.06709999999999999,
                    "Experience": 0.5696095238095238
                },
                "top_words": [
                    "theatre",
                    "kulcha",
                    "nachos",
                    "irish coffee",
                    "pav bhaji",
                    "chole",
                    "aloo paratha",
                    "actors",
                    "chaas",
                    "kokum"
                ]
            },
            {
                "name": "The Good Food Co.",
                "overall_scores": {
                    "Food": 0.08852500000000002,
                    "Service": 0.3182,
                    "Ambiance": 0.43847285714285716,
                    "Value for Money": 0.43617333333333336,
                    "Cleanliness": 0.43857604166666664,
                    "Wait": 0,
                    "Accessibility": 0.374240625,
                    "Atmosphere": 0.4951285714285715,
                    "Variety": -0.17556666666666665,
                    "Experience": 0.2928
                },
                "top_words": [
                    "pasta",
                    "wrap",
                    "paneer",
                    "veg",
                    "falafel",
                    "hummus",
                    "outlet",
                    "tex mex",
                    "bruschetta",
                    "garlic bread"
                ]
            },
            {
                "name": "The Coffee Bean & Tea Leaf",
                "overall_scores": {
                    "Food": 0.3182,
                    "Service": 0.04340000000000005,
                    "Ambiance": 0.3128316666666667,
                    "Value for Money": 0.3043916666666667,
                    "Cleanliness": 0.13261458333333334,
                    "Wait": 0,
                    "Accessibility": 0.0652638888888889,
                    "Atmosphere": 0.08855740740740742,
                    "Variety": 0.455,
                    "Experience": 0.58295
                },
                "top_words": [
                    "airport",
                    "service",
                    "sandwich",
                    "outlet",
                    "money",
                    "snacks",
                    "chicken",
                    "mocha",
                    "flavoured",
                    "cost"
                ]
            },
            {
                "name": "Silver Beach Cafe",
                "overall_scores": {
                    "Food": 0.7506,
                    "Service": 0,
                    "Ambiance": 0.41954166666666665,
                    "Value for Money": 0.60918,
                    "Cleanliness": 0.35924074074074075,
                    "Wait": 0,
                    "Accessibility": 0.34325833333333333,
                    "Atmosphere": 0.3548335476190476,
                    "Variety": 0,
                    "Experience": 0.375125
                },
                "top_words": [
                    "pizza",
                    "dinner",
                    "keto",
                    "quantity",
                    "romantic",
                    "risotto",
                    "healthy",
                    "fondue",
                    "main course",
                    "starter"
                ]
            },
            {
                "name": "BRU World Cafe",
                "overall_scores": {
                    "Food": 0.4404,
                    "Service": 0,
                    "Ambiance": 0.3481375,
                    "Value for Money": -0.2263,
                    "Cleanliness": 0.31985,
                    "Wait": 0,
                    "Accessibility": 0.255875,
                    "Atmosphere": 0.37005000000000005,
                    "Variety": 0,
                    "Experience": -0.2263
                },
                "top_words": []
            }
        ]
    */
    const [loading, setLoading] = useState(false)

    const getLocationAnalysis = async () => {
        setLoading(true)

        const requestOptions = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                venues: props.venues
            }),
        };

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/v1/get-analysis/",
                requestOptions
            );

            const data = await response.json();

            setLoading(false)

            if (!response.ok) {
                toast.error(data?.message)
                setLocationAnalysis([])
                return
            }

            toast.success(data.message)
            setLocationAnalysis(data.data)
        } catch (error) {
            toast.error(error.message)

            setLocationAnalysis([])
            setLoading(false)
        }
    }

    return (
        <div key={props.idx} className={`location-cards ${(!locationAnalysis || !locationAnalysis.length) ? '' : 'location-cards-max'} flex flex-wrap rounded-2xl bg-gray-200 overflow-hidden`}>
            <div className="w-full h-full flex flex-wrap pb-2">
                <div className={`w-full ${(!locationAnalysis || !locationAnalysis.length) ? 'md:w-full' : 'md:w-1/2  h-1/2 md:h-full'}`}>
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
                    <hr className='w-11/12 mx-auto bg-gray-300 my-4 h-0.5' />
                    <div className='w-full px-5'>
                        <p className='text-xl pb-2'>Top Competitors in the area:</p>
                        <ul className=''>
                            {
                                props.venues?.map((venue, index) => {
                                    const name = venue.name
                                    if (!name) return <></>

                                    return <li key={index} className='underline m-2 ml-5 text-sm text-blue-400 list-disc'><a href={`https://maps.google.com/maps/place?q=${name},${props.Neighborhood}&hl=en;z=14&amp;output=embed`} target='_blank' rel='noreferrer'>{name}</a></li>
                                })
                            }
                        </ul>
                    </div>
                </div>
                <div className={`w-full ${(!locationAnalysis || !locationAnalysis.length) ? 'md:w-full' : 'md:w-1/2 h-1/2 md:h-full'}`}>
                    {
                        (!locationAnalysis || !locationAnalysis.length) && !loading
                            ? <p className='text-sm cursor-pointer flex items-center justify-center' onClick={getLocationAnalysis}>Get Location Analysis <FontAwesomeIcon icon={faCaretRight} /></p>
                            : !!loading
                                ? <p className="text-sm flex items-center justify-center">Loading...</p>
                                : <ReviewAnalysis reviewAnalysis={locationAnalysis} />
                    }
                </div>
            </div>
        </div>
    )
}

export default LocationCard