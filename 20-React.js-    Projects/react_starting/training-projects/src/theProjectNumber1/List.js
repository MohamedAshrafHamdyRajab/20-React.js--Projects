import React from 'react';
const List = ({people,clearAll}) => 
{
    return(
        <div  className='border-2 border-gray-700 rounded-md sm:w-4/5 md:w-3/5 lg:w-3/5 xl:w-2/5 mx-auto mt-5 bg-slate-200 mb-10'>
            <h2 className='text-2xl my-3 w-40 mx-auto border-b-2 border-yellow-500 shadow-lg'>LIST PROJECT</h2>
            <p className='mt-7 text-left ml-5 text-2xl text-stone-800'>The Number of persons is {people.length}</p>
            {people.map((person) => 
            {
                return  <div key={person.id} className='m-10 rounded-xl flex justify-start '>
                            <img src={person.img} className='mr-4 w-24 h-24 rounded-full'/>
                            <div>
                            <h2 className='text-2xl text-stone-800 m-2'>{person.name}</h2>
                            <h4 className='text-xl text-gray-600 m-2'>{person.age} Years</h4>
                            </div>
                        </div>
            })}
            <button className='bg-pink-700 w-96 rounded-sm my-10 p-2 text-slate-200 sm:w-3/4' onClick={clearAll}>Clear All</button>
        </div>
    )
}
export default List;