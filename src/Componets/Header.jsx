import React from 'react'
// import "./index.css"
import { GoSearch } from "react-icons/go";
import { RiArrowDropDownLine } from "react-icons/ri";


// position: fixed;
//     box-shadow: 0px 0px 5px black;


function App() {
  return (
    <div className=''>
     <header class=" text-gray-600 body-font bg-black backdrop-blur-sm text-white ">
  <div class="container  backdrop-blur shadow-2xl rounded-md p-4 mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a class="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0 ">
      
      <span class="ml-3 text-xl text-white font-extrabold	 cursor-pointer	"> <a href="http://localhost:3000/">Alime</a> <span className='text-red-700 relative right-1'>.</span></span>
    </a>

    <nav class="md:mr-auto md:ml-4 font-medium	flex flex-wrap items-center text-base justify-center  relative left-[179px] gap-7">

    {/* position: relative;
    left: 179px;
    font-weight: 700;
    column-gap: 28px; */}


    
     {/* <a class="">First Link</a> */}
<a href='http://localhost:3000/'
  className="mr-5 cursor-pointer relative inline-block  hover:text-red-700 transition-colors duration-300"
>
  Home
</a>


{/* this is drop start */}

   {/* this is drop start */}
<div className="relative group inline-block">
  <a className="mr-5 cursor-pointer relative top-2 inline-block text-white hover:text-red-700 transition-colors duration-300">
    Pages  <div className='relative left-10 bottom-4 text-red-700'><RiArrowDropDownLine /></div>

  </a>

  {/* Dropdown items */}
  <div className="absolute left-0 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 bg-white shadow-lg rounded-md p-3 space-y-1 z-50 min-w-[150px]">
    <a href='http://localhost:3000/about' className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300">
      About
    </a>
    <a href='http://localhost:3000/gallery' className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300">
      Gallery
    </a>
    <br />
    <a href='http://localhost:3000/blog' className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300">
      Blog
    </a>
    <a href='http://localhost:3000/contact' className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300">
      Contact
    </a>

    {/* Nested Dropdown */}
    <div className="relative group/dropdown">
      <a className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300 flex items-center justify-between">
        Dropdown
        <svg
          className="w-4 h-4 ml-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M19 9l-7 7-7-7" />
        </svg>
      </a>

      {/* Second level items */}
      <div className="absolute left-full top-0 ml-2 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 bg-white shadow-lg rounded-md p-2 space-y-1 z-50">
        <a href='' className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300">
          Item 1
        </a>
        <a href='' className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300">
          Item 2
        </a>
        <a href='' className="mr-5 cursor-pointer relative inline-block text-black hover:text-red-700 transition-colors duration-300">
          Item 3
        </a>
      </div>
    </div>
  </div>
</div>
{/* this is drop end */}



      {/* this is drop end */}
      <a href='http://localhost:3000/about' class="mr-5 cursor-pointer relative inline-block  hover:text-red-700 transition-colors duration-300">About</a>
      <a href='http://localhost:3000/gallery' class="mr-5 cursor-pointer relative inline-block  hover:text-red-700 transition-colors duration-300">Gallery</a>
      <a href='http://localhost:3000/blog' class="mr-5 cursor-pointer relative inline-block  hover:text-red-700 transition-colors duration-300">Blog</a>
      <a href='http://localhost:3000/contact' class="mr-5 cursor-pointer relative inline-block  hover:text-red-700 transition-colors duration-300">Contact</a>
    </nav>
    <button class="inline-flex items-center border-0 text-white py-1 px-3 focus:outline-none hover:bg-gray-200 rounded text-base mt-4 md:mt-0 
">  <GoSearch />

    </button>
  </div>
</header>
    </div>
  )
}

export default App
