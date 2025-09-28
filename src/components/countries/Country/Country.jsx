import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlags  }) => {
    // console.log(country.currencies.currencies)
    // console.log(handleVisitedCountries )
    const [Visited, setVisited] = useState(false)
    // const [count, setCount] = useState(0)

    const handleVisited = () => {

        // setVisited(true)  //

        setVisited(!Visited)
        handleVisitedCountries(country)

    //     if(Visited === true){
    //         setVisited(false)
    //         handleVisitedCountries()
    //     }
    //     else{
    //         setVisited(true)
            
    //     }
     }

    return (
        <div className={`country ${Visited && 'country-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.png}/>
            <h3>Name : {country.name.common}</h3>
            <h3>Population : {country.population.population}</h3>
            <h3>Area : {country.area.area} {country.area.area > 300000 ? 'Big Country' : 'Small Country'}</h3>
            <h3>Capital : {country.capital.capital} </h3>
            
            <button onClick={handleVisited}>{Visited ? "Visited" : "Not Visited"}</button>
            <button onClick={()=> handleVisitedFlags(country.flags.flags.png)}>Add Flag</button>
        </div>
    );
};

export default Country;


/**
 * 1. inline css (style css)
 * 2.
 */