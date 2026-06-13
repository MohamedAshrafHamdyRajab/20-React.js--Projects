import React from 'react';
const Tab = ({item}) => 
{
    return(
        <div className=''>
            <h2 className='my-2 text-2xl w-72 mx-auto border-b-2 border-orange-900'>{item.title}</h2>
            <h4 className='my-6 mx-8 '>{item.dates}</h4>
            <p className='my-2 mx-8 '>{item.duties}</p>
        </div>
    )
}
export default Tab;