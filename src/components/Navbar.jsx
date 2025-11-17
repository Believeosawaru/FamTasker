import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative p-4 flex items-center justify-between overflow-visible">
      <h2 className="font-extrabold text-2xl text-secondary mono-trust md:ml-8">
        <span className="text-primary">Fam</span>Tasker
      </h2>

      <button
        onClick={() => setOpen(!open)}
        className="relative z-50 flex flex-col justify-center items-center w-12 h-12 md:hidden overflow-visible"
      >
        <span
          className={`block h-[3px] w-8 bg-gray-800 transition-transform duration-300 ease-in-out ${
            open ? 'rotate-45 translate-y-[7px]' : ''
          }`}
        />
        <span
          className={`block h-[3px] w-8 bg-gray-800 my-1.5 transition-opacity duration-300 ease-in-out ${
            open ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <span
          className={`block h-[3px] w-8 bg-gray-800 transition-transform duration-300 ease-in-out ${
            open ? '-rotate-45 -translate-y-[7px]' : ''
          }`}
        />
      </button>

      {/* Desktop Menu */}
<div className="hidden md:flex items-center w-full">

  <ul className="flex space-x-6 mx-auto pl-20">
    <li><a href="#">Home</a></li>
    <li><a href="#">About Us</a></li>
    <li><a href="#">Features</a></li>
    <li><a href="#">Pricing</a></li>
    <li><a href="#">Contact Us</a></li>
  </ul>

  <div className="space-x-4 ml-auto">
    <button className="border px-3 py-1 rounded">Login</button>
    <button className="bg-primary text-white px-3 py-1 rounded">
      Get Started
    </button>
  </div>
</div>


      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-gray-200 transition-all duration-300 ease-in-out overflow-hidden ${
          open ? 'max-h-70 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col items-center py-4 space-y-3">
          <li><a href="#">Home</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Features</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#">Contact Us</a></li>
          <div className="flex space-x-4 pt-2">
            <button className="border px-3 py-1 rounded">Login</button>
            <button className="bg-primary text-white px-3 py-1 rounded">
              Get Started
            </button>
          </div>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar