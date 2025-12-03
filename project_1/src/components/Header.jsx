import React from "react";

const Header = () => {
  return (
    <div className="container">
      <nav className="mt-[15px]">
        <ul className="navbar flex justify-between">
          <li className="nav-item">
            <a
              href="#intro"
              className="nav-link text-[18px] text-black capitalize hover:text-blue-500 font-bold "
            >
              Introduction
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#project"
              className="nav-link text-[18px] text-black capitalize hover:text-blue-500 font-bold "
            >
              Project
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#skill"
              className="nav-link text-[18px] text-black capitalize hover:text-blue-500 font-bold "
            >
              Skill
            </a>
          </li>
          <li className="nav-item">
            <a
              href="#contact"
              className="nav-link text-[18px] text-black capitalize hover:text-blue-500 font-bold "
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
