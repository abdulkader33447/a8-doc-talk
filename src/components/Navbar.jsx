import React from "react";
import logo from "../assets/logo.png";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div>
      <div className="navbar px-0  bg-[#EFEFEF] sm:w-10/12 w-11/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="" className="mr-2 sm:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink className={({isActive})=>(isActive?'text-blue-800 underline-offset-4':'')}>Home</NavLink>
              </li>
              <li>
                <a>Booking</a>
              </li>
              <li>
                <a>Blogs</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>
          <div className="flex cursor-pointer items-center justify-center">
            <img className="size-7 mr-2" src={logo} alt="" />
            <a href="/" className="text-2xl font-bold sm:block hidden">DocTalk</a>
          </div>
        </div>
        <div className="navbar-center hidden sm:flex">
          <ul className="menu menu-horizontal px-1 text-lg">
            <li>
              <a>Home</a>
            </li>
            <li>
              <a>Booking</a>
            </li>
            <li>
              <a>Blogs</a>
            </li>
            <li>
              <a>Contact</a>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn bg-[#176AE5] text-white rounded-full sm:text-lg">Emergency</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
