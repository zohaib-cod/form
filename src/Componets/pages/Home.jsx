import React from 'react'

const Home = () => {
  return (
    <div>
      {/* for all
        |
        v               */}
      <div
  className="bg-cover bg-center h-screen"
  style={{ backgroundImage: `url(${'/banner.jpg'})` }}
>

    {/* this is alimw text        from-orange-500 to-yellow-200 
    |
    v */}
  <h1 className=" p-20 text-[100px] font-bold  text-5xl font-bold bg-gradient-to-r from-[#ff9696] to-[#ffe89e]  bg-clip-text text-transparent">Hello <br />I'm Alime</h1>

{/* this is paraghaph p 
|
v */}

<div className="text-white relative pl-20 bottom-12"><p>I photograph very instinctively. Isee how it taken like that. I do not follow certain <br /> styles, philosophies or teachers</p></div>
<div>

    {/* this is quote button 
    |
    v */}
<button className='text-white border-2 border-rose-600 rounded-2xl  p-2 pl-8 pr-8 relative left-20'>Get A Queote </button>
</div>
{/* this is email
|
v */}
<div className='text-white pl-[22rem] relative bottom-10 underline'><a href="">alizohaibpkp12@gmail.com</a></div>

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

export default Home
