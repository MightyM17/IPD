import { useEffect, useState } from 'react'
import './../../stylesheets/data.css'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook, faCutlery, faPills, faShoppingCart, faUmbrellaBeach } from '@fortawesome/free-solid-svg-icons'

import loadingCube from './../../resources/images/loading_cube.png'
import { useNavigate } from 'react-router-dom'

const DataCollection = (props) => {
    useEffect(() => {
        props.setOnPage(5)
    }, [props])

    const navigate = useNavigate()

    const [businessType, setBusinessType] = useState("")

    const [typeRest, setTypeRest] = useState('Type of restaurant');
    const [typeCus, setTypeCus] = useState('Type of cuisine');
    const [targetAud, setTargetAud] = useState('Target audience');
    const [budget, setBudget] = useState('Choose Budget');
    const [location, setLocation] = useState('');

    const [loading, setLoading] = useState(false);

    const handleTypeRestChange = (e) => {
        setTypeRest(e.target.value);
    };

    const handleTypeCusChange = (e) => {
        setTypeCus(e.target.value);
    };

    const handleTargetAudChange = (e) => {
        setTargetAud(e.target.value);
    };

    const handleBudgetChange = (e) => {
        setBudget(e.target.value);
    };

    const handleLocationChange = (e) => {
        setLocation(e.target.value);
    };

    const handleContinueButton = (e) => {
        e.preventDefault()

        setLoading(true)

        const createUrl = `/other-locations?typeRest=${typeRest}&typeCus=${typeCus}&targetAud=${targetAud}&budget=${budget}&textQuery=${location}`

        setTimeout(() => {
            navigate(createUrl)
        }, 5000);

    }

    if (loading) {
        return (
            <>
                <div className="dataCollect mt-16">
                    <div className="data__loading">
                        <p className='text-5xl text-center text-white'>Fetching insights based on your chosen Business and Location</p>
                        <div className="loading-cube flex justify-center">
                            <img className='w-1/2' src={loadingCube} alt="Loading..." />
                        </div>
                    </div>
                </div>
            </>
        )
    }

    return (
        <div className='dataCollect mt-16'>
            <div className="collection-card flex flex-wrap py-16 items-center justify-center gap-4">
                {
                    !businessType?.length ?
                        <>
                            <div className="flex flex-wrap justify-center w-full">
                                <p className='text-2xl'>Type of Business</p>
                            </div>
                            <div className="data__list flex flex-wrap justify-center w-full gap-6">
                                <p onClick={() => setBusinessType("restaurant")} className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faCutlery} />
                                    restaurant
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faBook} />
                                    library
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faPills} />
                                    pharmacy
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faShoppingCart} />
                                    grocery
                                </p>
                                <p className="flex flex-wrap justify-center gap-2 cursor-pointer w-2/5 items-center">
                                    <FontAwesomeIcon icon={faUmbrellaBeach} />
                                    resort
                                </p>
                            </div>
                        </>
                        : <>
                            <form className='data__form flex flex-wrap gap-8 align-center justify-center' action="">
                                <select className='w-5/6' name="type_rest" value={typeRest} onChange={handleTypeRestChange} id="">
                                    <option defaultValue value="Type of restaurant">Type of restaurant?</option>
                                    <option value="Diner">Diner</option>
                                    <option value="Cafe">Cafe</option>
                                    <option value="Fine Dining">Fine Dining</option>
                                    <option value="Fast Food">Fast Food</option>
                                    <option value="Casual dining">Casual dining</option>
                                    <option value="Food Truck">Food Truck</option>
                                    <option value="Buffet">Buffet</option>
                                    <option value="Pizza">Pizza</option>
                                    <option value="Pizza">Pizza</option>
                                    <option value="Bistro">Bistro</option>
                                </select>
                                <select className='w-5/6' name="type_cus" value={typeCus} onChange={handleTypeCusChange} id="">
                                    <option defaultValue value="Type of cusine">Type of cusine?</option>
                                    <option value="Indian">Indian</option>
                                    <option value="Chinese">Chinese</option>
                                    <option value="Punjabi">Punjabi</option>
                                    <option value="Italian">Italian</option>
                                    <option value="Thai">Thai</option>
                                    <option value="French">French</option>
                                    <option value="Mexican">Mexican</option>
                                    <option value="Greek">Greek</option>
                                    <option value="American">American</option>
                                    <option value="Carrabian">Carrabian</option>
                                    <option value="Greek">Greek</option>
                                </select>
                                <select className='w-5/6' name="target_aud" value={targetAud} onChange={handleTargetAudChange} id="">
                                    <option defaultValue value="Target audience">Target audience?</option>
                                    <option value="Family">Family</option>
                                    <option value="Teenagers">Teenagers</option>
                                    <option value="Adults">Adults</option>
                                    <option value="Kids">Kids</option>
                                    <option value="All">All</option>
                                </select>
                                <select className='w-5/6' name="budget" value={budget} onChange={handleBudgetChange} id="">
                                    <option defaultValue value="Budget/funding">Choose Budget</option>
                                    <option value="less than 5cr"> &lt; 5Cr</option>
                                    <option value="5-10Cr">5Cr - 10Cr</option>
                                    <option value="10-15Cr">10Cr - 15Cr</option>
                                    <option value="10-15Cr">15Cr - 20Cr</option>
                                    <option value="greater than 20Cr">&gt; 20Cr</option>
                                </select>
                                <input
                                    className='w-5/6'
                                    type="text"
                                    placeholder='Specify Location'
                                    value={location}
                                    onChange={handleLocationChange}
                                />
                            </form>
                            <button onClick={handleContinueButton} className='application-button'>Continue</button>
                        </>
                }
            </div>
        </div>
    )
}

export default DataCollection