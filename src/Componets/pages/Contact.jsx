import React from "react";
import { FaCamera, FaPencilAlt, FaFilm } from "react-icons/fa";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

import { IoHomeOutline } from "react-icons/io5";
import { MdArrowForwardIos } from "react-icons/md";

export default function Contact() {
  return (
<div>
{/* // ============================= */}

{/* for all
        |
        v               */}
      <div
  className="bg-cover bg-center h-96"
  style={{ backgroundImage: `url(${'/banner.jpg'})` }}
>

<div className='text-red-700'><h1 className='text-white font-bold flex justify-center  relative top-40 text-4xl pl-[5rem] text-red-700	'>Contact</h1></div>

<div ><a href="http://localhost:3000/" className='text-white flex justify-center text-center items-center relative top-44 text-xl '> <IoHomeOutline />
All <span className='text-xs	relative left-2'><MdArrowForwardIos />
</span> </a> </div>




<div className='text-red-700'><a href="http://localhost:3000/gallery" className='text-white flex justify-center text-center items-center relative top-36 pl-[9rem]  text-red-700 text-xl '>Contact</a></div>

</div>{/* end div for all */}

    {/* //  =============== */}
    <div className="bg-white px-4 md:px-20 py-12">

{/* ================= */}


        {/* ================== */}
      {/* Top Text Section */}
      <div className="mb-10">
        <h2 className="text-4xl font-bold mb-6">Let’s Work <br /> Together</h2>

        <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
          {/* Email */}
          <div>
            <p className="font-semibold text-black">Email</p>
            <p>alizohaibpkp12@gmail.com</p>
          </div>

          {/* Visit */}
          <div>
            <p className="font-semibold text-black">Visit Us</p>
            <p>Arfa Kareem Tower, Ferozepur Road, Lahore</p>
          </div>

          {/* Call */}
          <div>
            <p className="font-semibold text-black">Call Us</p>
            <p>+92 318 4360458</p>
          </div>
        </div>
      </div>

      {/* Bottom Google Map */}
      <div className="w-full h-[400px]">
        <iframe
          title="Arfa Tower Map"
          src="https://www.google.com/maps?q=Arfa+Kareem+Tower,+Lahore,+Pakistan&output=embed"
          width="100%"
          height="100%"
          className="w-full h-full rounded-md border-0"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>

    </div>
  );
}
