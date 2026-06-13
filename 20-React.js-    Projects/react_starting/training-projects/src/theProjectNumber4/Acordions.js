import React , {useState} from "react";
import Data from "./Data";
import Acordion from "./Acordion";
const Acordions = () =>
{
    
    return(
        <div className='border-2 rounded-lg my-4 border-neutral-500 sm:w-4/5 md:w-3/5 lg:w-3/5 xl:w-3/5 mx-auto'>
            <h2 className='text-2xl capitalize border-b-2 border-yellow-500 shadow-lg w-56 my-3 mx-auto'>ACORDION PROJECT</h2>
            {Data.map((item) => 
            {
                return <Acordion key={item.id} item={item}/>
            })}
        </div>
    )
}
export default Acordions;