import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'

import './../../stylesheets/location.css'
import LocationCard from './LocationCard'
import Loading from '../pure_components/Loading'

const ShowData = () => {
    const [placesData, setPlacesData] = useState(null)
    // testing data
    /*
        {
            "leastCompetitiveAreas": [
                {
                    "Neighborhood": "Sahar, Vile_Parle",
                    "Latitude": 19.103697657038587,
                    "Longitude": 72.86192957179921,
                    "Entropy": 2.464083914678576
                },
                {
                    "Neighborhood": "Kajuwadi, Andheri",
                    "Latitude": 19.10396000000003,
                    "Longitude": 72.86694000000006,
                    "Entropy": 2.461259716028323
                },
                {
                    "Neighborhood": "Poisar, Juhu",
                    "Latitude": 19.214720000000057,
                    "Longitude": 72.85200000000003,
                    "Entropy": 2.458070148276981
                }
            ],
            "littleCompetitiveAreas": [
                {
                    "Neighborhood": "Nehru Nagar, Vile_Parle",
                    "Latitude": 19.103270000000066,
                    "Longitude": 72.83231000000006,
                    "Entropy": 2.322685347179518,
                    "venues": [
                        {
                            "name": "The Chocolate Heaven",
                            "coordinates": {
                                "latitude": 19.104219376484483,
                                "longitude": 72.83675861374584
                            }
                        },
                        {
                            "name": "Prithvi Cafe",
                            "coordinates": {
                                "latitude": 19.106153210060764,
                                "longitude": 72.82586610755753
                            }
                        },
                        {
                            "name": "The Good Food Co.",
                            "coordinates": {
                                "latitude": 19.098453349622396,
                                "longitude": 72.84576866155109
                            }
                        },
                        {
                            "name": "The Coffee Bean & Tea Leaf",
                            "coordinates": {
                                "latitude": 19.11062745905693,
                                "longitude": 72.82528211526264
                            }
                        },
                        {
                            "name": "Silver Beach Cafe",
                            "coordinates": {
                                "latitude": 19.113884435435864,
                                "longitude": 72.8242178258384
                            }
                        },
                        {
                            "name": "BRU World Cafe",
                            "coordinates": {
                                "latitude": 19.09882973907753,
                                "longitude": 72.82763830491872
                            }
                        }
                    ],
                    "VenueNameCount": 6
                },
                {
                    "Neighborhood": "D.N. Nagar, Andheri",
                    "Latitude": 19.125050000000044,
                    "Longitude": 72.83248000000003,
                    "Entropy": 2.290045428574283,
                    "venues": [
                        {
                            "name": "Bistro 1 Cafe",
                            "coordinates": {
                                "latitude": 19.136656435439225,
                                "longitude": 72.82913638330596
                            }
                        },
                        {
                            "name": "Di Bella",
                            "coordinates": {
                                "latitude": 19.125454233244547,
                                "longitude": 72.8223460003714
                            }
                        },
                        {
                            "name": "Silver Beach Cafe",
                            "coordinates": {
                                "latitude": 19.113884435435864,
                                "longitude": 72.8242178258384
                            }
                        },
                        {
                            "name": "The Coffee Bean & Tea Leaf",
                            "coordinates": {
                                "latitude": 19.11062745905693,
                                "longitude": 72.82528211526264
                            }
                        },
                        {
                            "name": "Honey Hut",
                            "coordinates": {
                                "latitude": 19.129420709831354,
                                "longitude": 72.82200347719848
                            }
                        },
                        {
                            "name": "Quench Cafe",
                            "coordinates": {
                                "latitude": 19.12870959792062,
                                "longitude": 72.81925138459135
                            }
                        }
                    ],
                    "VenueNameCount": 6
                },
                {
                    "Neighborhood": "Versova, Andheri",
                    "Latitude": 19.128137552242194,
                    "Longitude": 72.83149287638581,
                    "Entropy": 2.30691134392265,
                    "venues": [
                        {
                            "name": "Bistro 1 Cafe",
                            "coordinates": {
                                "latitude": 19.136656435439225,
                                "longitude": 72.82913638330596
                            }
                        },
                        {
                            "name": "Di Bella",
                            "coordinates": {
                                "latitude": 19.125454233244547,
                                "longitude": 72.8223460003714
                            }
                        },
                        {
                            "name": "Silver Beach Cafe",
                            "coordinates": {
                                "latitude": 19.113884435435864,
                                "longitude": 72.8242178258384
                            }
                        },
                        {
                            "name": "Honey Hut",
                            "coordinates": {
                                "latitude": 19.129420709831354,
                                "longitude": 72.82200347719848
                            }
                        },
                        {
                            "name": "Quench Cafe",
                            "coordinates": {
                                "latitude": 19.12870959792062,
                                "longitude": 72.81925138459135
                            }
                        },
                        {
                            "name": "The House",
                            "coordinates": {
                                "latitude": 19.13101420194339,
                                "longitude": 72.8139107478365
                            }
                        }
                    ],
                    "VenueNameCount": 6
                }
            ]
        }
    */
    const [loading, setLoading] = useState(true)

    const navigate = useNavigate()

    
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const typeRestParam = urlParams.get('typeRest');
        const locationsParam = urlParams.get('locations');

        if(!typeRestParam) {
            toast('Select the type of restaurant', {icon: '⚠️'});
            return navigate('/collect-data')
        }
        if(!locationsParam) {
            toast('Select atleast one location', {icon: '⚠️'});
            return navigate('/collect-data')
        }
        
        const fetchData = async () => {
            setLoading(true);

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
                
                toast.success(data.message)
                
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
        const loadingMessages = [
            "Fetching insights based on your chosen Cuisine and Location",
            "Collecting restaurants",
            "Analyzing restaurant locations",
            "Filtering out unnecessary restaurants",
            "Selecting the best locations",
            "Gathering local restaurant data",
            "Scouring the neighbourhood",
            "Calculating the ideal dining destinations",
            "Exploring nearby dining options",
        ]

        return (
            <Loading messages={loadingMessages} />
        )
    }
    
    return (
        <div className='mt-28'>
            <p className='text-4xl text-center'>
                Top Reccomended locations
            </p>
            <div className='flex flex-wrap justify-center align-center text-gray-600'>
                <div className='flex flex-wrap w-11/12'>
                    <div className='w-full flex flex-wrap justify-evenly gap-8 mt-8 mb-14'>
                        {
                            placesData?.littleCompetitiveAreas?.map((area, idx) => {
                                const areaName = area.Neighborhood.split(",");
                                if (!areaName || !area.Latitude || !area.Longitude) return <></>
                                return (
                                    <LocationCard key={idx} idx={idx} Neighborhood={area.Neighborhood} Latitude={area.Latitude} Longitude={area.Longitude} areaName={areaName} venues={area.venues} />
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