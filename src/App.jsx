import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './assets/css/style.css'
import './assets/css/style.css'

// import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className='main w-screen h-screen p-5 bg-linear-to-l from-green-700 from-0% to-green-200' dir='rtl'>
        <div className='sub-main w-full h-80 bg-white p-5 rounded-2xl flex justify-center items-center'>
          <div className='content w-full md:w-1/2 flex flex-col gap-5 text-center'>
            <h1 className='text-green-600 text-2xl font-bold text-shadow-lg text-shadow-green-300'>به کدیاد خوش آمدید</h1>
            <div>
              <form className='flex gap-2'>
                <input type='text' className='border border-gray-300 rounded-md w-full h-10'></input>
                <button className='border border-gray-300 bg-green-700 text-white rounded-md w-18 h-10'>ثبت</button>
              </form>
            </div>
            <div className='border border-gray-300 rounded-md w-full h-10'>
              <span>کارت شماره 1</span>
              <span>
                <i class="fa-solid fa-check" style="color: #63E6BE;"></i>
                <i class="fa-solid fa-xmark" style="color: #FFD43B;"></i>
                <i class="fa-solid fa-trash" style="color: #ed0c0c;"></i>
              </span>
            </div>
            <div className='border border-gray-300 rounded-md w-full h-10'>
              
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
