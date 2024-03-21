import React, { useEffect, useState } from 'react'
import loadingCube from './../../resources/images/loading_cube.png'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import './../../stylesheets/location.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationArrow } from '@fortawesome/free-solid-svg-icons'

const ShowData = () => {
    const [placesData, setPlacesData] = useState([])
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()
    
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const typeRestParam = urlParams.get('typeRest');
        const locationsParam = urlParams.get('locations');

        // const checkData = () => {
        //     if (!typeRestParam || !locationsParam) {
        //         navigate('/collect-data')
        //         return;
        //     }

        //     const body = {
        //         target_restaurant_type: typeRestParam,
        //         locations: locationsParam.split(" ")
        //     }

        //     console.log(body)
        // }

        const fetchData = async () => {
            setLoading(true)

            if (!typeRestParam || !locationsParam) {
                navigate('/collect-data')
            }

            const requestOptions = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    target_restaurant_type: typeRestParam,
                    locations: locationsParam.split(" ")
                }),
            };

            try {
                const response = await fetch(
                    "http://127.0.0.1:8000/api/v1/get-locations/",
                    requestOptions
                );
                
                const data = await response.json();

                console.log(data)
                
                if (!response.ok) {
                    toast.error(data.message)
                    navigate('/collect-data')
                    return
                }

                toast.success("Locations fetched")

                setPlacesData(data.data)
                
                setLoading(false)
            } catch (error) {
                toast.error(error.message)
                navigate('/collect-data')
            }
        };

        fetchData();
    }, [navigate]);

    if (loading) {
        return (
            <>
                <div className="dataCollect">
                    <div className="data__loading w-full md:w-3/4 lg:w-1/2 pt-36 pb-28">
                        <p className='text-5xl text-center text-white'>Fetching insights based on your chosen Cusine and Location</p>
                        <div className="loading-cube flex justify-center">
                            <img className='w-1/2' title='loading' src={loadingCube} alt="Loading..." />
                        </div>
                    </div>
                </div>
            </>
        )
    }

    return (
        <div className='mt-28'>
            <p className='text-4xl text-center'>
                Top Reccomended locations
            </p>
            <div className='flex flex-wrap justify-center align-center text-gray-600'>
                <div className='flex flex-wrap w-11/12'>
                    <div className='w-full flex flex-wrap justify-center gap-4 mt-8 mb-14'>
                        {
                            placesData?.littleCompetitiveAreas?.map((area, idx) => {
                                const areaName = area.Neighborhood.split(",");
                                if (!areaName || !area.Latitude || !area.Longitude) return <></>

                                return (
                                    <div key={idx} className='location-cards flex flex-wrap p-5 rounded-2xl bg-gray-200'>
                                        <div className='w-full'>
                                            <iframe
                                                title={area.Neighborhood}
                                                width="100%"
                                                height="300"
                                                src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&q=${area.Latitude},${area.Longitude}`}
                                            />
                                        </div>
                                        <div className='w-full flex flex-wrap mt-4 tracking-wide font-normal'>
                                            <div className='w-1/2'>
                                                <p className='text-2xl'>{areaName[0]}</p>
                                                <p>{areaName[1]}</p>
                                            </div>
                                            <div className="w-1/2 flex items-center justify-end">
                                                <a href={`https://maps.google.com/maps?q=${area.Latitude},${area.Longitude}&hl=en;z=14&amp;output=embed`} target='_blank' rel='noreferrer'>
                                                    <FontAwesomeIcon className="text-xl" icon={faLocationArrow} />
                                                </a>
                                            </div>
                                        </div>
                                        <hr className='w-full bg-gray-300 my-4 h-0.5' />
                                        <div className='w-full'>
                                            <p className='text-xl'>Top Competitors in the area:</p>
                                            <ul className=''>
                                                {
                                                    area?.venues?.map((venue, index) => {
                                                        const name = venue.name
                                                        if (!name) return <></>

                                                        return <li key={index} className='underline ml-5 text-sm text-blue-400 list-disc'><a href={`https://maps.google.com/maps/place?q=${name},${area.Neighborhood}&hl=en;z=14&amp;output=embed`} target='_blank' rel='noreferrer'>{name}</a></li>
                                                    })
                                                }
                                            </ul>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>

                </div>

                <div className='flex flex-wrap w-11/12 mt-14'>
                    <p className='w-full text-4xl text-center'>
                        Locations with lesser compition
                    </p>

                    <div className='w-full flex flex-wrap justify-center gap-4 mt-8 mb-14'>
                        {
                            placesData?.leastCompetitiveAreas.map((area, idx) => {
                                const areaName = area.Neighborhood.split(",");
                                if (!areaName) return <></>

                                return (
                                    <div key={idx} className='location-cards flex flex-wrap p-5 rounded-2xl bg-gray-200'>
                                        <div className='w-full'>
                                            <iframe
                                                title={area.Neighborhood}
                                                width="100%"
                                                height="300"
                                                src={`https://www.google.com/maps/embed/v1/place?key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY}&q=${area.Latitude},${area.Longitude}`}
                                            />
                                        </div>
                                        <div className='w-full mt-4 tracking-wide font-normal'>
                                            <p className='text-2xl'>{areaName[0]}</p>
                                            <p>{areaName[1]}</p>
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ShowData