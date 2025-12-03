import React, { useState } from "react";
import todo from "./todoData";

const ToDo = () => {
  const [data, setData] = useState(todo);
  const removeItem = (id) => {
    const newData = data.filter((ele) => ele.id !== id);
    setData(newData);
  };
  //remove all

  const removeAll = () => {
    setData([]);
  };

  return (
    <>
      <div className="p-5 text-center">
        <h1 className="text-5xl font-bold">ToDo app</h1>
        <div className="mt-5 px-80">
          {data.map((ele) => {
            return (
              <div key={ele.id} className="mt-5">
                <div className="border-2 p-3 text-xl font-medium rounded-2xl flex justify-between items-center">
                  {ele.task}
                  <button
                    className=" capitalize bg-red-800 text-base px-[18px] py-[9px] rounded-xl text-white hover:bg-amber-300 hover:text-black cursor-pointer"
                    onClick={() => {
                      return removeItem(ele.id);
                    }}
                  >
                    delet
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <button
          className=" capitalize bg-amber-950 text-white p-3 rounded-2xl mt-4 hover:bg-black cursor-pointer"
          onClick={removeAll}
        >
          remove all
        </button>
      </div>
    </>
  );
};

export default ToDo;
