import React from "react";
import Tour from "./Tour";
const Tours = ({tours}) => 
{
    return(
        <div>
            <h2 className='my-3 text-2xl w-56 border-b-2 border-yellow-500  mx-auto shadow-lg'>TOURS PROJECT</h2>
            {tours.map((tour)=>
            {
                return <Tour key={tour.id} tour={tour}/>
            })}
        </div>
    )
}
export default Tours;