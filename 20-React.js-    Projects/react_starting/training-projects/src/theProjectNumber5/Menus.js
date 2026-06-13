import React , {useState} from "react";
import menuData from "./menuData";
import Menu from "./Menu";
const Menus = () =>
{
    const [category,setCategory]=useState('all');
    const categoryFunc = (cate) =>
    {
        setCategory(cate); 
    }
    return(
        <div>
            <h2 className='shadow-lg text-2xl capitalize border-b-2 border-yellow-500 w-56 my-5 mt-10 mx-auto'>MENUS PROJECT</h2>
            <button onClick={()=>categoryFunc('all')}  className='mx-4 bg-lime-400 w-20 my-5 rounded-lg p-3 hover:bg-lime-800 hover:text-slate-50 duration-150 md:w-28 lg:w-32 xl:w-40 hover:shadow-lg'>all</button>
            <button onClick={()=>categoryFunc('breakfast')} className='mx-4 bg-lime-400 w-24 my-5 rounded-lg p-3 hover:bg-lime-800 hover:text-slate-50 duration-150 md:w-28 lg:w-32 xl:w-40 hover:shadow-lg'>breakfast</button>
            <button onClick={()=>categoryFunc('launch')} className='mx-4 bg-lime-400 w-20 my-5 rounded-lg p-3 hover:bg-lime-800 hover:text-slate-50 duration-150 md:w-28 lg:w-32 xl:w-40 hover:shadow-lg'>launch</button>
            <button onClick={()=>categoryFunc('dinner')} className='mx-4 bg-lime-400 w-20 my-5 rounded-lg p-3 hover:bg-lime-800 hover:text-slate-50 duration-150 md:w-28 lg:w-32 xl:w-40 hover:shadow-lg'>dinner</button>
            <div className=' grid grid-cols-1 gap-x-8 md:grid-cols-1 lg:grid-cols-2 lg:gap-x-10 xl:gap-x-20 '>
            {menuData.map((item) => 
            {
                if(category == 'all')
                {
                    return <Menu key={item.id} item={item}/>
                }
                else if(item.category == category)
                {
                    return <Menu key={item.id} item={item}/>
                }
            })}
            </div>
        </div>
    )
}
export default Menus;