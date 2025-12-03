import React from "react";
import skillData from "../data/skill-item";

const Skill = () => {
  return (
    <div className="container px-4 py-5" id="skill">
      <h2 className="pb-2 border-b-2 font-bold text-3xl uppercase">Skills</h2>
      <div className="flex flex-wrap gap-4 mt-[30px]">
        {skillData.map((item, index) => {
          return (
            <div key={index} className="flex items-start basis-[24%] gap-3">
              <span className="text-[30px]" style={{ color: item.color }}>
                <i className={item.icon}></i>
              </span>
              <div>
                <h4 className="font-bold  text-[1.5rem]">{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Skill;
