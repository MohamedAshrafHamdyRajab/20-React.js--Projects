import React from "react";

const Review = ({review,index}) => 
{
    return(
        <div className=' '>
            <img src={review[index].img} className='w-24 h-24 rounded-full mx-auto my-4 border-b-4 border-sky-800 '/>
            <h3 className='font-bold text-lg'>{review[index].name}</h3>
            <h4 className='text-lg text-indigo-800'>{review[index].job}</h4>
            <p className='text-lg mx-7'>{review[index].text}</p>
        </div>
    )
}
export default Review;