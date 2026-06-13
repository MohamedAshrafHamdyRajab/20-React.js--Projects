import React from 'react';

const Todo = ({item,index,todoDelete}) => 
{
    return(
        <div className='flex justify-center items-center'>
            <h4 className='bg-sky-300 w-96 my-2 h-10 py-1 text-xl hover:bg-sky-900 hover:text-white hover:shadow-lg cursor-pointer duration-150 hover:h-12 hover:py-2'>{item.title}</h4>
            <button id={item.id} onClick={()=>todoDelete(item.id)} className='bg-red-700 w-10 h-10 text-white my-2 hover:bg-red-900 shadow-lg cursor-pointer hover:h-12 duration-150'>X</button>
        </div>
    )
}
export default Todo;