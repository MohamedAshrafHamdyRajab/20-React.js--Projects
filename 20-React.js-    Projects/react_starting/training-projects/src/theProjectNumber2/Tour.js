import React , {useState} from "react";

const Tour = ({tour}) => 
{
    const [more,setMore]=useState(false);
    return(
        <div className='bg-gray-200 my-5 shadow-lg mx-auto sm:w-4/5 md:w-3/5 lg:w-2/5 xl:w-2/5'>
            <img src={tour.img} alt={tour.img} className='w-full h-64'/>
            <div className='flex justify-between my-4'>
                <h2 className='ml-5 font-bold'>{tour.name}</h2>
                <h4 className='mr-5 text-blue-800'>${tour.price}</h4>
            </div>
            <p className='text-lg font-serif mx-6'>{more ? tour.info : tour.sub}</p>
            <button onClick={()=>{setMore(!more)}}>{more ? 'show less' : 'show more'}</button>
        </div>
    )
}
export default Tour;