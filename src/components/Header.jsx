import React from "react";
import Logo from "../assets/logo.png";
import Frame from "../assets/Frame.png";
export default function Header() {
  return (
    <header className="w-full p-2 px-4">
      <div className="flex justify-between items-center">
        {/* Left logo */}
        <img 
          src={Logo} 
          alt="VFilms Logo" 
          className="h-6 sm:h-8 md:h-10 w-auto px-4"
        />
        {/* Right logo */}
        <img 
          src={Frame} 
          alt="VFilms Logo" 
          className="h-6 sm:h-8 md:h-10 w-auto"
        />
      </div>
    </header>
  );
}
