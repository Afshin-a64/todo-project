import { Fragment, StrictMode } from 'react'

const TopForm = ()=>{
    return(
        <Fragment>
            <h1 className='text-green-600 text-2xl font-bold text-shadow-lg text-shadow-green-300'>به کدیاد خوش آمدید</h1>
            <div>
              <form className='flex gap-2'>
                <input type='text' className='border border-gray-300 rounded-md w-full h-10'></input>
                <button className='border border-gray-300 bg-green-700 text-white rounded-md w-18 h-10'>ثبت</button>
              </form>
            </div>
        </Fragment>
    )
}

export default TopForm