import React , {useState} from "react";
import Review from "./Review";

const Reviews = ({review}) => 
{
    const [index,setIndex]=useState(0);
    const nextButton = () =>
    {
        if(index == 3)
        {
            setIndex(0);
        }
        else
        {
            setIndex(index+1)
        }
    }
    const prevButton = () =>
    {
        if(index == 0)
        {
            setIndex(3);
        }
        else
        {
            setIndex(index-1)
        }
    }
    const randoButton = () =>
    {
        let c = setIndex(Math.floor(Math.random()*4));
        return c;
        // if(index == 3)
        // {
        //     setIndex(0);
        // }
        // else if(index == 0)
        // {
        //     setIndex(3);
        // }
        console.log(index);
    }
    return(
        <div className='border-2 rounded-lg my-5 shadow-lg sm:w-4/5 md:w-3/5 lg:w-3/5 xl:w-3/5 mx-auto'>
           <h2 className='my-3 text-2xl w-56 border-b-2 border-yellow-500 mx-auto shadow-lg '>REVIEWS PROJECT</h2>
           <Review review={review} index={index}/>
            <button onClick={prevButton} className='bg-orange-300 w-32 p-1 font-bold rounded-lg hover:bg-orange-700 duration-100 hover:text-white mx-2 my-3 outline-none'>Previous</button>
            <button onClick={randoButton} className='bg-orange-300 w-32 p-1 font-bold rounded-lg hover:bg-orange-700 duration-100 hover:text-white mx-2 my-3 outline-none'>Random</button>
            <button onClick={nextButton} className='bg-orange-300 w-32 p-1 font-bold rounded-lg hover:bg-orange-700 duration-100 hover:text-white mx-2 my-3 outline-none'>Next</button>
        </div>
    )
}
export default Reviews;