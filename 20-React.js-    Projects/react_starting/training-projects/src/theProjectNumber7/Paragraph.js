import React from 'react';
const Paragraph = ({item}) =>
{
    return(
        <div className='border-b-2 border-zinc-500 my-7 shadow-lg xl:w-2/5 lg:w-3/5 mx-auto md:w-4/5'>
            <h6 className='text-xl my-3 border-b-2 w-56 mx-auto border-orange-300'>Paragraph Number {item.id}</h6>
            <p className='mx-6 my-3 text-left'>{item.data}</p>
        </div>
    )
}
export default Paragraph;