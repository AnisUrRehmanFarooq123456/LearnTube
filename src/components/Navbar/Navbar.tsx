"use client";

import Link from "next/link";
import "./Navbar.css";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link href={"/"}>
          <div className="logo">LearnTube</div>
        </Link>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link href="/" className={pathname === "/" ? "active-link" : ""}>
            Home
          </Link>

          <Link
            href="/courses"
            className={pathname === "/courses" ? "active-link" : ""}
          >
            Courses
          </Link>

          <Link
            href="/categories"
            className={pathname === "/categories" ? "active-link" : ""}
          >
            Categories
          </Link>

          <Link
            href="/about"
            className={pathname === "/about" ? "active-link" : ""}
          >
            About
          </Link>

          <Link
            href="/contact"
            className={pathname === "/contact" ? "active-link" : ""}
          >
            Contact
          </Link>
        </nav>
        <Link href={"/payment"}>
          <button className="join-btn">Join Now</button>
        </Link>

        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
