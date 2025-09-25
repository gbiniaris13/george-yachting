import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="bg-black min-h-screen">
        <nav className="bg-black border border-b-white shadow-md h-24 flex flex-row items-center justify-start">
          <div className="flex flex-col mr-auto px-6 py-3 justify-start items-start">
            {/* Logo on the left */}
            <a href="/" className="flex items-center space-x-2">
              {/* <svg
                className="h-8 w-8 text-blue-600"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.08V7.92c0-.41.47-.65.8-.4l4.67 3.08c.27.18.27.52 0 .7l-4.67 3.08c-.33.25-.8.01-.8-.4z" />
              </svg> */}
              <span className="font-bold text-xl text-gray-800">YourLogo</span>
            </a>

            {/* Desktop Navigation Links */}
            {/* <ul className="hidden md:flex items-center space-x-8 text-gray-600 font-semibold">
              <li>
                <a href="/about" className="hover:text-blue-600">
                  About
                </a>
              </li>
              <li>
                <a href="/services" className="hover:text-blue-600">
                  Services
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-blue-600">
                  Contact
                </a>
              </li>
            </ul> */}

            {/* Mobile Menu Button */}
            <div className="md:hidden"></div>
          </div>
        </nav>
        <div className="min-h-[calc(100dvh-192px)] flex flex-col items-center justify-center">
          <h1 className="text-white font-bold text-3xl lg:text-7xl text-center">
            Page coming soon...
          </h1>
        </div>
      </div>
    </>
  );
}

export default App;
