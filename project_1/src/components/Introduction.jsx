import React from "react";
import personalData from "../data/PersonalData";

const Introduction = () => {
  return (
    <div className="container">
      <div className=" mt-[70px] flex items-center" id="intro">
        <div className="w-[50%]">
          <h2 className="text-7xl font-bold">{personalData.name}</h2>
          <div className="text-base mt-7">{personalData.indroduction}</div>
          <button className=" capitalize text-2xl bg-amber-600 font-semibold p-[15px] rounded-2xl  hover:bg-black hover:text-white cursor-pointer mt-7">
            contact me
          </button>
        </div>
        <div className=" w-[50%] inline-flex justify-center ">
          <img
            className="w-[500px] h-[500px] rounded-full object-cover"
            src={personalData.img}
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Introduction;
