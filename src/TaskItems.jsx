import { Fragment, StrictMode, useContext } from "react";
import { taskContext } from "./taskContext.js";

const TaskItems = () => {
  // const items = useContext(taskContext)
  // console.log(items.taskItems)
  const { taskItems, setTaskItems } = useContext(taskContext);

  const changeDone = (id) => {
        const index = taskItems.findIndex((item) => item.id === id);
        let newTaskItems = [...taskItems];
        newTaskItems[index].done = !newTaskItems[index].done;
        setTaskItems(newTaskItems);
  };
  const deleteItem = (id) => {
        let newTasks = taskItems.filter((obj) => obj.id !== id)
        setTaskItems(newTasks);
  };

  if (taskItems.length) {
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
              <i
                onClick={() => changeDone(item.id)}
                className={`fa-solid ${item.done ? "fa-xmark" : "fa-check"} ${
                  item.done ? "text-yellow-400" : "text-green-600"
                }  mx-3 cursor-pointer`}
              ></i>
              <i
                onClick={() => deleteItem(item.id)}
                className="fa-solid fa-trash text-red-500 mx-3 cursor-pointer"
              ></i>
            </span>
          </div>
        ))}
      </>
    );
  } else {
    return (
      <h1 className="font-bold text-red-600 text-xl">هیچ کاری ثبت نشده است!</h1>
    );
  }
};

export default TaskItems;
