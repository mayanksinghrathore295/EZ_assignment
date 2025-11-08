
import React from "react";
import Header from "./Header";
import Footervector from "../assets/FooterVector.png"; 
import Vector from "../assets/Vector.png"; 
import BG from "../assets/BG.png"; 
export default function Layout({ children }) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-[color:var(--bg,#fbf4ef)]">
      {/* Background */}
      <div
        className="absolute inset-0 bg-center bg-cover opacity-100"
          style={{ backgroundImage: `url(${BG})` }} 
      />

      {/* Mandalas */}
      <img
  src={Footervector}
  alt=""
  className="pointer-events-none absolute top-0 right-0  
             w-40 sm:w-56 md:w-72 lg:w-96"
/>

     <img
  src={Vector}
  alt=""
  className="pointer-events-none absolute left-0 bottom-0 
             w-40 sm:w-56 md:w-72 lg:w-96"
/>

      {/* Page content */}
      <div className="relative z-10 flex flex-col min-h-screen">
  <Header />
  <main className="flex-grow">{children}</main>
</div>

    </div>
  );
}
