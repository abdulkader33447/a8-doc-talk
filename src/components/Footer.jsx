import React from "react";
import logo from "../assets/logo.png";
import { Link, NavLink } from "react-router";
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { FaSquareFacebook, FaSquareXTwitter, FaXTwitter } from "react-icons/fa6";
import { BsLinkedin } from "react-icons/bs";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-white text-base-content rounded p-10">
        <div className="flex cursor-pointer items-center justify-center">
          <a href="/">
            {" "}
            <img className="size-7 mr-2" src={logo} alt="" />
          </a>
          <a href="/" className="text-2xl font-bold">
            DocTalk
          </a>
        </div>
        <ul tabIndex={0} className="flex gap-6 ">
          <NavLink to="/">
            <li>Home</li>
          </NavLink>
          <NavLink
            to="/booking"
            className={({ isActive }) =>
              isActive ? "text-blue-800 text-[16px] underline" : ""
            }
          >
            <li>Booking</li>
          </NavLink>
          <NavLink
            to="/blogs"
            className={({ isActive }) =>
              isActive ? "text-blue-800  text-[16px] underline" : ""
            }
          >
            <li>Blogs</li>
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "text-blue-800  text-[16px] underline" : ""
            }
          >
            <li>Contact</li>
          </NavLink>
        </ul>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a className="bg-white" href="https://www.facebook.com/profile.php?id=100022417866700" target="_blank">
            <FaSquareFacebook className="w-7 h-7 text-[#018BFF]" />
            </a>
            {/* <a className="bg-white" href="https://x.com/" target="_blank">
            <FaSquareXTwitter className="w-6 h-7 te-[#0F0F0F] " />
            </a> */}
            <a className="bg-white" href="https://www.linkedin.com/in/abdul-kader-80a7a5350/" target="_blank">
            <BsLinkedin className="w-6 h-7 text-[#127DB7]" />
            </a>
            <a href="https://www.youtube.com/" target="_blank">
            <FaYoutube className="w-7 h-7 text-[#FF0000]" />
            </a>
          </div>
        </nav>
        <aside>
          <p>
            Copyright © {new Date().getFullYear()} - All right reserved by ACME
            Industries Ltd
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
