import React from "react";
import personalData from "../data/PersonalData";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8  mt-9" id="contact">
      <div className="container">
        <div className="flex flex-wrap justify-between">
          <div>
            <h3 className="text-4xl uppercase font-bold tracking-widest text-[#ecf0f1]">
              {personalData.name}
            </h3>
            <p className="text-[14px] my-3">
              Lower Mid Level web developer | machine learning enthusiast
            </p>
            <div className=" text-base text-[#95a5a6] flex gap-1 items-center">
              <span className=" inline-flex items-center justify-center text-[#e74c3c]">
                <i className={personalData.contactInfo.locationIcon}></i>
              </span>
              {personalData.contactInfo.address}
            </div>
            <div className="text-base text-[#95a5a6] flex gap-1 items-center mt-1">
              <span className="inline-flex items-center justify-center text-[#3498db]">
                <i className={personalData.contactInfo.emailIcon}></i>
              </span>
              {personalData.contactInfo.email}
            </div>
          </div>
          <div>
            <h3 className=" uppercase text-4xl tracking-widest font-bold">
              contact with me
            </h3>
            <div className="mt-7 flex items-center gap-3 justify-center">
              {personalData.socialLinks.map(function (social, index) {
                return (
                  <a
                    key={index}
                    className=" inline-flex items-center justify-center text-3xl"
                    href={social.url}
                    target="blank"
                    style={{ color: social.color }}
                  >
                    <i className={social.icon}></i>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
        <div className="text-center text-sm capitalize py-2">
          @{new Date().getFullYear()} MD. Walid Hossain. All rights reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
