import React from 'react'
import { IoHomeOutline } from "react-icons/io5";
import { MdArrowForwardIos } from "react-icons/md";

const Gallery = () => {
  return (
    <div>
      













 {/* for all
        |
        v               */}
      <div
  className="bg-cover bg-center h-96"
  style={{ backgroundImage: `url(${'/banner.jpg'})` }}
>

<div className='text-red-700'><h1 className='text-white font-bold flex justify-center  relative top-40 text-4xl pl-[5rem] text-red-700	'>Gallery</h1></div>

<div ><a href="http://localhost:3000/" className='text-white flex justify-center text-center items-center relative top-44 text-xl '> <IoHomeOutline />
All <span className='text-xs	relative left-2'><MdArrowForwardIos />
</span> </a> </div>




<div className='text-red-700'><a href="http://localhost:3000/gallery" className='text-white flex justify-center text-center items-center relative top-36 pl-[9rem]  text-red-700 text-xl '>Gallery</a></div>

</div>{/* end div for all */}

  
<div className="under-heroAll h-full pb-16 "> {/* start ALL Human Nature Country Video center after hero section */}



    <div className="all-center-nav flex justify-center gap-12 font-bold	pt-24 text-xl">
        <a href="" className='underline decoration-red-700'>All</a>
        <a href="">Human</a>
        <a href="">Nature</a>
        <a href="">Country</a>
        <a href="">Video</a>
    </div>
   <div className="galler">    {/* start Gallery div */}


<section class="text-gray-600 body-font">
  <div class="container px-5 py-14 mx-auto flex flex-wrap">
    <div class="flex flex-wrap md:-m-2 -m-1">
      <div class="flex flex-wrap w-1/2">

            {/* plus start */}


        <div class="md:p-2 p-1 w-1/2 text-black">
          <img alt="gallery" class="w-full object-cover h-full object-center block" src="uncle.jpg " />
        
        </div>
             {/* plus end */}


        <div class="md:p-2 p-1 w-1/2">
          <img alt="gallery" class="w-full object-cover h-full object-center block" src="first.jpg
          " />
        </div>
        <div class="md:p-2 p-1 w-full">
          <img alt="gallery" class="w-full h-full object-cover object-center block" src="style.jpg" />
        </div>
      </div>
      <div class="flex flex-wrap w-1/2">
        <div class="md:p-2 p-1 w-full">
          <img alt="gallery" class="w-full h-full object-cover object-center block" src="banner.jpg" />
        </div>
        <div class="md:p-2 p-1 w-1/2">
          <img alt="gallery" class="w-full object-cover h-full object-center block" src="men.jpg" />
        </div>
        <div class="md:p-2 p-1 w-1/2">
          <img alt="gallery" class="w-full object-cover h-full object-center block" src="zoh.jpg" />
  
  
        </div>
  <div class="relative group overflow-hidden">
  <img src="uncle.jpg" class="w-full object-cover h-full object-center transition-transform duration-300 group-hover:scale-110" alt="gallery" />
  <div class="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <span class="text-white text-5xl font-bold">+</span>
  </div>
</div>

      </div>
    </div>
  </div>

</section>

<div className='button flex justify-items-center justify-center'>
<button className='border-2 rounded-2xl border-rose-700 px-2 '>View More</button>

</div>

   </div>{/* end gallery div  */}

     </div> {/* end of All after hero section  div */}










    </div>
  )
}

export default Gallery
