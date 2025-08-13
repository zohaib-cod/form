import React from 'react'
import { FaCamera, FaPencilAlt, FaFilm } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

import { IoHomeOutline } from "react-icons/io5";
import { MdArrowForwardIos } from "react-icons/md";

const About = () => {
  return (
    <div>
      

 {/* for all
        |
        v               */}
      <div
  className="bg-cover bg-center h-96"
  style={{ backgroundImage: `url(${'/banner.jpg'})` }}
>

<div className='text-red-700'><h1 className='text-white font-bold flex justify-center  relative top-40 text-4xl pl-[5rem] text-red-700	'>About Us</h1></div>

<div ><a href="http://localhost:3000/" className='text-white flex justify-center text-center items-center relative top-44 text-xl '> <IoHomeOutline />
All <span className='text-xs	relative left-2'><MdArrowForwardIos />
</span> </a> </div>




<div className='text-red-700'><a href="http://localhost:3000/gallery" className='text-white flex justify-center text-center items-center relative top-[9rem] pl-[9rem]  text-red-700 text-xl '>About</a></div>

</div>{/* end div for all */}




<section class="text-gray-600 body-font pt-16">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16  md:mb-0 items-center text-center  relative bottom-[4rem] pl-[6rem]">
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-bold text-gray-900 gap-3">  <span className='decoration-red-700'>We</span> Live For Passion
      </h1> <br /> <br />
      <p class="mb-8 leading-relaxed font-sans text-xl">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et do sunt explicabo. Nemo enim ipsam et dolore magnam <br /> aliquam quaerat voluptatem. <br /><br />Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et do sunt explicabo. Nemo enim ipsam et dolore magnam aliquam quaerat voluptatem.</p>
      <div class="flex justify-center">
        <button class="inline-flex text-black border-red-700 hover:bg-red-700 border-2  py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded-full text-lg">Contact Us</button>
       
      </div>
    </div>

    {/* this  */}
   <div class="relative lg:max-w-lg lg:w-full md:w-1/2 w-5/6 cursor-pointer">

  <img
    class="object-cover object-center rounded scale-105 brightness-75 transition-transform duration-700 animate-pulse"
    alt="hero"
    src="https://preview.colorlib.com/theme/alime/img/bg-img/17.jpg.webp"
  />
  <div class="absolute inset-0 flex items-center justify-center">
    <div class="bg-white bg-opacity-70 p-4 rounded-full shadow-2xl animate-bounce">
      <svg class="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 20 20">
        <path d="M6 4l12 6-12 6V4z" />
      </svg>
    </div>
  </div>
</div>

{/* this */}


  </div>
</section>



    {/* now  */}

<section className="bg-[#f9f9f9] py-16 px-4 text-center">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-12">Why Choose Us</h2>

      {/* Cards Container */}
      <div className="flex flex-wrap justify-center gap-8">

        {/* Card 1 */}
        <div className="relative group bg-white rounded-xl shadow-md p-6 w-full sm:w-[300px] transition-all duration-500 hover:bg-[#ff5e5e] hover:text-white">
          {/* Floating Icon */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="bg-[#ff5e5e] text-white p-4 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">
              <FaFilm size={28} />
{/* bg-[#ff5e5e] */}

            </div>
          </div>
          {/* Content */}
          <div className="mt-10 text-center">
            <h3 className="text-lg font-semibold mb-2">High Quality Images</h3>
            <p className="text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              elit, sed do eiusmod te
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative group bg-white rounded-xl shadow-md p-6 w-full sm:w-[300px] transition-all duration-500 hover:bg-[#ff5e5e] hover:text-white">
          {/* Floating Icon */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="bg-[#ff5e5e] text-white p-4 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">
              <FaPencilAlt size={28} />
            </div>
          </div>
          {/* Content */}
          <div className="mt-10 text-center">
            <h3 className="text-lg font-semibold mb-2">Abundant Experience</h3>
            <p className="text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              elit, sed do eiusmod te
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="relative group bg-white rounded-xl shadow-md p-6 w-full sm:w-[300px] transition-all duration-500 hover:bg-[#ff5e5e] hover:text-white">
          {/* Floating Icon */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="bg-[#ff5e5e] text-white p-4 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110">
              <FaCamera size={28} />
            </div>
          </div>
          {/* Content */}
          <div className="mt-10 text-center">
            <h3 className="text-lg font-semibold mb-2">Modern Equipments</h3>
            <p className="text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              elit, sed do eiusmod te
            </p>
          </div>
        </div>
      </div>
    </section>

{/* now  */}

{/* strat our team */}

 <div className="py-10 bg-white text-center">
      <h2 className="text-4xl font-bold mb-10">Our Team</h2>

      <div className="flex justify-center gap-6 px-4 flex-wrap">
        {/* Card 1 */}
        <div className="w-64 bg-white hover:bg-red-700 transition-colors duration-500 rounded-xl shadow-lg p-6 group">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden">
            <img
              src="zoh.jpg"
              alt="Andrew Dean"
              className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
            />
          </div>
          <div className="text-center mt-4">
            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-white">
              Zohaib
            </h3>
            <p className="text-sm text-red-600 group-hover:text-white">PHOTOGRAPHER</p>
            <div className="flex justify-center gap-4 mt-4 text-gray-500 group-hover:text-white text-lg">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaPinterestP />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="w-64 bg-white hover:bg-red-700 transition-colors duration-500 rounded-xl shadow-lg p-6 group">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden">
            <img
              src="/drink.jpg"
              alt="Tommy Kim"
              className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
            />
          </div>
          <div className="text-center mt-4">
            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-white">
              Ali
            </h3>
            <p className="text-sm text-red-600 group-hover:text-white">PHOTOGRAPHER</p>
            <div className="flex justify-center gap-4 mt-4 text-gray-500 group-hover:text-white text-lg">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaPinterestP />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="w-64 bg-white hover:bg-red-700 transition-colors duration-500 rounded-xl shadow-lg p-6 group">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden">
            <img
              src="/one.jpg"
              alt="Max McCormick"
              className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
            />
          </div>
          <div className="text-center mt-4">
            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-white">
              Max zoh
            </h3>
            <p className="text-sm text-red-600 group-hover:text-white">PHOTOGRAPHER</p>
            <div className="flex justify-center gap-4 mt-4 text-gray-500 group-hover:text-white text-lg">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaPinterestP />
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="w-64 bg-white hover:bg-red-700 transition-colors duration-500 rounded-xl shadow-lg p-6 group">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden">
            <img
              src="/blood.jpg"
              alt="Robert Ward"
              className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
            />
          </div>
          <div className="text-center mt-4">
            <h3 className="text-xl font-semibold text-gray-800 group-hover:text-white">
              Alizoh
            </h3>
            <p className="text-sm text-red-600 group-hover:text-white">PHOTOGRAPHER</p>
            <div className="flex justify-center gap-4 mt-4 text-gray-500 group-hover:text-white text-lg">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaPinterestP />
            </div>
          </div>
        </div>
      </div>
    </div>
{/* end our team */}
    </div>
  )
}

export default About
