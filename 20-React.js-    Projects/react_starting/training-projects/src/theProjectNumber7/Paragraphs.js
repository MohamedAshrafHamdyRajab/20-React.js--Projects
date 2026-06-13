import React, { useState } from 'react';
import Paragraph from './Paragraph';
import ParagraphData from './ParagraphData';
const Paragraphs = () =>
{
    const [input,setInput]=useState('')
    return(
        <div className='py-5'>
            <h2 className='text-2xl w-64 border-b-2 mx-auto border-yellow-500 shadow-lg'>PARAGRAPHS PROJECT</h2>
            <h3 className='my-5 text-lg w-96 border-b-2 border-green-700 shadow-lg mx-auto'>Please Enter Number between 1 to 8</h3>
            <input  onChange={(e)=>{setInput(e.target.value)}} value={input} className='w-48 bg-gray-300 text-gray-800 rounded-lg my-5 h-10 shadow-lg outline-none'/>
            {input > 8 ? <div className='text-xl text-red-800 font-bold my-5'>ENTER A VALUE LESS THAN 8</div> 
            : ParagraphData.map(item => 
            {
                if(item.id <= input)
                {
                    return <Paragraph key={item.id} item={item}/>
                }
            })}
        </div>
    )
}
export default Paragraphs;