import React , {useState} from "react";

const Acordion = ({item}) =>
{
    const [show,setShow]=useState(false);
    const showToggle = () => 
    {
        setShow(!show);
    }
    return(
        <div className='border-2 shadow-lg my-4 w-5/5 mx-auto rounded-lg sm:w-4/5'>
           <div className='flex justify-between p-5 items-stretch'>
                <h2 className=''>{item.question}</h2>
                {show ? <button onClick={showToggle} className='w-6 h-6 rounded-full font-bold bg-stone-400'>-</button> : <button onClick={showToggle} className='w-6 h-6 rounded-full font-bold bg-stone-400'>+</button>}
           </div>
           {show ? <h4 className='mx-4 text-sm py-5'>{item.answer}</h4> : <h4></h4>}
        </div>
    )
}
export default Acordion;