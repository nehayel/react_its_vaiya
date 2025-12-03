import React from "react";
import projectData from "../data/project-data";

const Projects = () => {
  return (
    <div className="container ">
      <div className="mt-[85px]" id="project">
        <h2 className=" uppercase text-3xl font-bold border-b-2 pb-2">
          Projects
        </h2>
        <div className="flex flex-col gap-[100px]">
          {projectData.map(function (item, index) {
            return (
              <div
                key={index}
                className="flex flex-wrap justify-between mt-[30px] items-center"
              >
                <div className=" w-[48%]">
                  <h3 className=" text-3xl font-semibold uppercase tracking-widest">
                    {item.title}
                  </h3>
                  <p className="text-[#95a5a6] mt-2">{item.description}</p>
                  <a
                    href="#"
                    className=" uppercase text-xl font-bold leading-0 text-[#ecf0f1] bg-[#2c3e50] p-8 inline-block mt-7 hover:bg-black"
                  >
                    {item.button}
                  </a>
                </div>
                <div className="w-[48%] flex flex-wrap gap-[4%] gap-y-[30px]">
                  {item.feature.map(function (feature, keyId) {
                    return (
                      <div key={keyId} className="w-[48%] space-y-[9px]">
                        <span
                          className="text-4xl "
                          style={{ color: feature.color }}
                        >
                          <i className={feature.icon}></i>
                        </span>
                        <h3 className=" text-2xl uppercase font-semibold tracking-widest mt-[9px]">
                          {feature.title}
                        </h3>
                        <p className="text-base text-[#2c3e50]">
                          {feature.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;
