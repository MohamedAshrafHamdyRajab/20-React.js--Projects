import React , {useState} from 'react';
import tabsData from './tabsData';
import Tab from './Tab'
const Tabs = () => 
{
    const [order,setOrder]=useState(1);
    const orderFunc = (orderNum) =>
    {
        setOrder(orderNum)
    }
    return(
        <div>
            <h2 className='text-2xl my-2 mt-10 w-52 border-b-2 border-yellow-500  mx-auto shadow-lg'>TABS PROJECTS</h2>
            <div className='lg:flex justify-around '>
                <div className='lg:flex lg:flex-col'>
                    <button onClick={()=>orderFunc(1)} className='mx-10 bg-yellow-400 w-20 rounded-lg p-2 my-5 hover:bg-yellow-800 hover:text-white hover:shadow-lg duration-150'>TOMMY</button>
                    <button onClick={()=>orderFunc(2)} className='mx-10 bg-yellow-400 w-20 rounded-lg p-2 my-5 hover:bg-yellow-800 hover:text-white hover:shadow-lg duration-150'>BICGROP</button>
                    <button onClick={()=>orderFunc(3)} className='mx-10 bg-yellow-400 w-20 rounded-lg p-2 my-5 hover:bg-yellow-800 hover:text-white hover:shadow-lg duration-150'>CUKER</button>
                </div>
                <div className='mt-4'>
                    {tabsData.map(item => 
                        {
                            if(item.id == order)
                            {
                                return <Tab key={item.id} item={item}/>
                            }
                        })}
                </div>
            </div>
        </div>
    )
}
export default Tabs;