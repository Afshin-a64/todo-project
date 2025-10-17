import { Fragment, StrictMode, useContext } from "react";
import { taskContext } from "./taskContext.js";

const TaskItems = () => {
  // const items = useContext(taskContext)
  // console.log(items.taskItems)
  const { taskItems, setTaskItems } = useContext(taskContext);
  console.log(taskItems);
  return (
    <>
      {taskItems.map((item) => (
        <div
          className={`border border-gray-300 rounded-md w-full h-10
            flex justify-between items-center px-4
            ${item.done ? "bg-green-300" : ""}`}
        >
          <span>{item.title}</span>
          <span>
            {
                item.done ? (
                    <i className="fa-solid fa-xmark text-yellow-400 mx-3"></i>
                ) : (
                    <i className="fa-solid fa-check text-green-600 mx-3"></i>
                )
            }            
            <i className="fa-solid fa-trash text-red-500 mx-3"></i>
          </span>
        </div>
      ))}
    </>
  );
};

export default TaskItems;
