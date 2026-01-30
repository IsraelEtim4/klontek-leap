"use client";
import React, { useState } from "react";
import Link from "next/link";
import * as SC from "../../../style";
import { ChevronDown } from "lucide-react"; // You can install lucide-react or use a unicode arrow

const Header = () => {
  const [isDropdownOpen, setDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen((prev) => !prev);
  };

  const courses = [
    { title: "Frontend Development", href: "/courses/software" },
    { title: "Backend Development", href: "/courses/software" },
    { title: "UI/UX Design", href: "/courses/product-design" },
        { title: "Data Science", href: "/courses/ai-ml" },
    { title: "Product Design", href: "/courses/product-design" },
    { title: "Software Development", href: "/courses/software" },
    { title: "Web3 Development", href: "/courses/web3" },
    { title: "Cloud Computing", href: "/courses/cloud-computing" },
    { title: "AI & Machine Learning", href: "/courses/ai-ml" },
    { title: "Cybersecurity", href: "/courses/cyber-security" },
    { title: "Blockchain Development", href: "/courses/blockchain" },
  ];

  return (
    <SC.Header className="relative z-50">
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wide text-white">Klontek</div>

      {/* Navigation */}
      <SC.Nav>
        <SC.NavLink href="/" className="hover:bg-white hover:text-[#004AAD] px-3 py-2 rounded transition">
          About Us
        </SC.NavLink>

        {/* Dropdown Courses */}
        <div className="relative">
          <SC.NavLink
            onClick={toggleDropdown}
            className="flex items-center gap-1 transition py-2"
          >
            Courses
            <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
          </SC.NavLink>

          {isDropdownOpen && (
            <SC.Dropdown>
              {courses.map((course, index) => (
                <Link
                  key={index}
                  href={course.href}
                  className="block px-4 py-2 hover:bg-gray-100 transition"
                  onClick={() => setDropdownOpen(false)}
                >
                  {course.title}
                </Link>
              ))}
            </SC.Dropdown>
          )}
        </div>

        <SC.NavLink href="/" className="hover:bg-white hover:text-[#004AAD] px-3 py-2 rounded transition">
          FAQ
        </SC.NavLink>

        <SC.NavLink href="/" className="hover:bg-white hover:text-[#004AAD] px-3 py-2 rounded transition">
          Contact Us
        </SC.NavLink>
      </SC.Nav>

      {/* CTA Button */}
      <div className="md:block">
        <Link className="tekup-default-btn" href="/about-us">
          Register Now <i className="ri-arrow-right-up-line"></i>
        </Link>
      </div>
    </SC.Header>
  );
};

export default Header;
