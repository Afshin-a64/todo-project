import { Fragment, StrictMode, useContext, useState } from 'react'
import { taskContext } from './taskContext'

const TopForm = ()=>{
  const [task, setTask] = useState("")

  const {taskItems, setTaskItems} = useContext(taskContext)
  
  const handleSetTasskItems = (e)=>{
    e.preventDefault()
    setTaskItems(
    [... taskItems, {id:Math.random(), title:task, done:false}]
    )
    setTask("")
  }

  const handleSetTask = (e)=>{
    setTask(e.target.value)
  }
    return(
        <Fragment>
            <h1 className='text-green-600 text-2xl font-bold text-shadow-lg text-shadow-green-300'>به کدیاد خوش آمدید</h1>
            <div>
              <form className='flex gap-2' onSubmit={handleSetTasskItems}>
                <input onChange={handleSetTask} type='text' className='border border-gray-300 rounded-md w-full h-10' value={task}></input>
                <button className='border border-gray-300 bg-green-700 text-white rounded-md w-18 h-10 cursor-pointer'>ثبت</button>
              </form>
            </div>
        </Fragment>
    )
}

export default TopForm