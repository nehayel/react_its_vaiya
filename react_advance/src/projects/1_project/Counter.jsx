import { useState } from "react";

const Counter = () => {
  let [count, setCount] = useState(0);
  const increase = () => {
    setCount((prev) => {
      return prev + 1;
    });
  };
  const Decrease = () => {
    setCount((prev) => {
      return prev > 0 ? prev - 1 : 0;
    });
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <>
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <div className="text-center">
            <div className="text-7xl mb-6">{count}</div>
            <button
              className="text-xl font-bold bg-red-500 text-white inline-block py-[9px] px-[15px] rounded-2xl cursor-pointer "
              onClick={Decrease}
            >
              Decrease
            </button>
            <button
              className="text-xl font-bold bg-blue-500 text-white inline-block py-[9px] px-[15px] rounded-2xl cursor-pointer ml-3"
              onClick={increase}
            >
              increase
            </button>
          </div>
          <button
            className="text-xl font-bold bg-yellow-500 text-white inline-block py-[9px] px-[15px] rounded-2xl cursor-pointer mt-4"
            onClick={reset}
          >
            reset
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
