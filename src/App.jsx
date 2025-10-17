import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import "./assets/css/style.css";
import TopForm from "./TopForm";
import TaskItems from "./TaskItems";
import { taskContext } from "./taskContext.js";
// import './App.css'

function App() {
  const [taskItems, setTaskItems] = useState([
    {
      id: 1,
      title: "کارت شماره 1",
      done: false
    },
    {
      id: 2,
      title: "کارت شماره 2",
      done: true
    },
    {
      id: 3,
      title: "کارت شماره 3",
      done: false
    },
  ]);

  return (
    <>
      <div
        className="main w-screen h-screen p-5 bg-linear-to-l from-green-700 from-0% to-green-200"
        dir="rtl"
      >
        <div className="sub-main w-full h-80 bg-white p-5 rounded-2xl flex justify-center items-center">
          <div className="content w-full md:w-1/2 flex flex-col gap-5 text-center">
            <taskContext.Provider value={
              {
                taskItems,
                setTaskItems,
              }
            }>
              <TopForm />
              <TaskItems />
            </taskContext.Provider>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
