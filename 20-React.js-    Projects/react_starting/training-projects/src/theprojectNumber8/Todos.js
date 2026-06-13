import React , {useState} from 'react';
import Todo from './Todo';
const Todos = () => 
{
    let newArr;
    const [input,setInput]=useState('');
    const [todoArr,setTodoArr]=useState([])
    const todoArrFunc = () =>
    {
        setTodoArr([...todoArr,{id:Math.floor(Math.random()*100),title:input}])
        setInput('');
    }
    const todoDelete = (n) =>
    {
        setTodoArr(todoArr.filter(item => item.id != n))    
    }
    return(
        <div>
            <h2 className='my-3 text-2xl w-60 border-b-2 border-yellow-500 mx-auto shadow-lg'>TODO LIST PROJECT</h2>
            <h2 className='my-5 w-64 border-b-2 mx-auto border-zinc-700 text-xl shadow-lg'>Please Enter Your Missions</h2>
            <input onChange={(e)=>{setInput(e.target.value)}} value={input} className='bg-slate-200 w-56 h-10 outline-none rounded-lg mx-5 my-5 text-zinc-800 hover:shadow-md duration-150'/>
            <button onClick={todoArrFunc} className='bg-orange-600 w-32 rounded-xl h-10 text-xl hover:bg-orange-300 hover:text-gray-800 text-white hover:shadow-lg duration-150'>Add</button>
            <div className='bg-orange-100 rounded-lg py-5 sm:w-4/5 md:w-3/5 lg:w-3/5 xl:w-2/5 mx-auto'>
                {todoArr.map((item,index) => 
                    {
                    return <Todo key={item.id} item={item} index={index} todoDelete={todoDelete}/>
                    })}
            </div>
        </div>
    )
}
export default Todos;