import React from 'react'
import { FaCamera, FaPencilAlt, FaFilm } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";
import { IoHomeOutline } from "react-icons/io5";
import { MdArrowForwardIos } from "react-icons/md";
const Blog = () => {
  return (
    <div>


{/* =============================== */}
{/* for all
        |
        v               */}
      <div
  className="bg-cover bg-center h-96"
  style={{ backgroundImage: `url(${'/banner.jpg'})` }}
>

<div className='text-red-700'><h1 className='text-white font-bold flex justify-center  relative top-40 text-4xl pl-[68px] text-red-700	'>Blog</h1></div>

<div ><a href="http://localhost:3000/" className='text-white flex justify-center text-center items-center relative top-44 text-xl '> <IoHomeOutline />
All <span className='text-xs	relative left-2'><MdArrowForwardIos />
</span> </a> </div>




<div className='text-red-700'><a href="http://localhost:3000/blog" className='text-white flex justify-center text-center items-center relative top-[148px] pl-[8rem]  text-red-700 text-xl '>Blog</a></div>

</div>{/* end div for all */}
{/* ================================ */}



        
      <section class="text-gray-600 body-font mr-36 ml-36">
  <div class="container px-5 py-24 mx-auto flex flex-wrap">
   
    <div class="flex flex-wrap md:-m-2 -m-1">
      <div class="flex flex-wrap w-1/2">
        <div class="md:p-2 p-1 w-1/2 object-cover bg-cover">
        {/* image first */}
          <img alt="gallery" class="w-full object-cover h-full object-center block    hover:transition-transform duration-300 bg-cover" src="men.jpg" />
          <p className='text-white relative left-5 bottom-20 text-[10px]'>May 19,2019 | 3 Comments</p>
          <h1 className='relative bottom-[5rem] right-12 text-center text-white font-bold'>The Female Body <br /> Shape Men Find</h1>
          <a href="" className='text-white relative bottom-[462px] ml-[10rem]  rounded-sm pl-1 pr-1 pb-1 text-sm bg-red-700 hover:bg-black transition-colors duration-300 '> Photography</a>
        </div>
        <div class="md:p-2 p-1 w-1/2">
        {/* imag  second*/}
          <img alt="gallery" class="w-full object-cover h-full object-center block" src="banner.jpg" />
          <p className='text-white relative left-5 bottom-20 text-[10px]'>May 19,2019 | 3 Comments</p>
          <h1 className='relative bottom-[5rem] right-12 text-center text-white font-bold'>The Female Body <br /> Shape Men Find</h1>
        <a href="" className='text-white relative bottom-[462px] ml-[10rem] rounded-sm pl-1 pr-1 pb-1 text-sm bg-red-700 hover:bg-black transition-colors duration-300 '> Photography</a>
        </div>
        <div class="md:p-2 p-1 w-full">
            {/* image third */}
          <img alt="gallery" class="w-full h-full object-cover object-center block" src="style.jpg" />
  <p className='text-white relative left-5 bottom-20 text-[10px]'>May 19,2019 | 3 Comments</p>
          <h1 className='relative bottom-[5rem] ml-4 text-white font-bold'>The Female Body  Shape Men  Find Most <br /> Attractive</h1>
        <a href="" className='text-white relative bottom-[46rem] ml-[26rem] rounded-sm pl-1 pr-1 pb-1 text-sm bg-red-700 hover:bg-black transition-colors duration-300 '> Photography</a>

        </div>
      </div>
      <div class="flex flex-wrap w-1/2">
        <div class="md:p-2 p-1 w-full">
            {/* image  forth */}
          <img alt="gallery" class="w-full h-full object-cover object-center block" src="uncle.jpg" />

  <p className='text-white relative left-5 bottom-20 text-[10px]'>May 19,2019 | 3 Comments</p>
          <h1 className='relative bottom-[5rem] ml-3 text-white font-bold'>The Female Body  Shape Men  Find Most <br /> Attractive</h1>
        <a href="" className='text-white relative bottom-[42rem] ml-[27rem] rounded-sm pl-1 pr-1 pb-1 text-sm bg-red-700 hover:bg-black transition-colors duration-300 '> Photography</a>

        </div>
        <div class="md:p-2 p-1 w-1/2">
        {/* image fifth  */}
          <img alt="gallery" class="w-full object-cover h-full object-center block" src="real.png" />

  <p className='text-white relative left-5 bottom-20 text-[10px]'>May 19,2019 | 3 Comments</p>
          <h1 className='relative bottom-[5rem] right-12 text-center text-white font-bold'>The Female Body <br /> Shape Men Find</h1>
        <a href="" className='text-white relative bottom-[33rem] ml-[10rem] rounded-sm pl-1 pr-1 pb-1 text-sm bg-red-700 hover:bg-black transition-colors duration-300 '> Photography</a>

        </div>
        <div class="md:p-2 p-1 w-1/2">

        {/* image  sixth*/}
          <img alt="gallery" class="w-full object-cover h-full object-center block" src="drink.jpg" />


  <p className='text-white relative left-5 bottom-20 text-[10px]'>May 19,2019 | 3 Comments</p>
          <h1 className='relative bottom-[5rem] right-12 text-center text-white font-bold'>The Female Body <br /> Shape Men Find</h1>
        <a href="" className='text-white relative bottom-[33rem] ml-[10rem] rounded-sm pl-1 pr-1 pb-1 text-sm bg-red-700 hover:bg-black transition-colors duration-300 '> Photography</a>

        </div>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Blog
