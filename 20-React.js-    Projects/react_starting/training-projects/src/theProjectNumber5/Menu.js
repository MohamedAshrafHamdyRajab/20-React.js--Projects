import React from "react";
const Menu = ({item}) =>
{
    return(
        <div className='my-4 flex'>
            <img src={item.img} className='h-32 w-40 ml-3 rounded-lg'/>
            <div className=' w-5/6 md:w-4/6 '>
                <div className='flex justify-between  w-5/5 border-b-2 border-zinc-800'>
                    <p className='ml-5'>{item.name}</p>
                    {/* <h4>{item.category}</h4> */}
                    <p className='mr-2 sm:mr-32 md:mr-0 text-yellow-500 font-bold'>${item.price}</p>
                </div>
                <p className='mt-5 mx-5 text-left text-sm'>{item.desc}</p>
            </div>
        </div>
    )
}
export default Menu;