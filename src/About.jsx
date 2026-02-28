import React, { useEffect } from 'react';
import './About.css';
import AOS from 'aos'; // <-- shu yerda o'zgartirish
import 'aos/dist/aos.css'; // AOS CSS ni ham import qilish kerak

export default function About() {
    useEffect(() => {
        AOS.init({
          duration: 1000, // animatsiya tezligi
          once: true,     // faqat 1 marta ishlaydi
        });
    }, []);

  return (
    <div>
<div className="box">
    <div  className="text">
    <h2 data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine"><span>a</span>bout</h2>
    <h3 data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">WE ARE THE BEST QUALITY AND <br />
    TRAEDITIONAL RESTAURANT</h3>
    <img data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" src="2.png" alt="" />
    <p data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">These days are all Happy and Free. These days are all share them with me oh baby. Till <br />
the one day when the lady met this fellow and they knew it was much more than a hunch. <br />
Good bye gray sky hello blue. There's nothing can hold me when I hold you.</p> 
<p data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine">Now the world don't move to the beat of just one drum. What might be right for you may <br />
not be right for some. No phone no lights no motor car not a single luxury. Like Robinson <br />
Crusoe it's primitive as can be. Goodbye gray sky hello blue.</p>
<div data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" className="imglar">
    <img src="3.png" alt="" />
    
    <div data-aos="fade-right"
     data-aos-offset="300"
     data-aos-easing="ease-in-sine" className="icon">
        <b>JACKLIN ROCKY</b>
       <div className="ic">
       <img src="6.png" alt="" />
        <img src="5.png" alt="" />
        <img src="7.png" alt="" />
       </div>
    </div>
</div>
    </div>

    <div className="ikkirasm">
        <img  data-aos="fade-left"
     data-aos-offset="350"
     data-aos-easing="ease-in-sine" src="8.png" alt="" />
        <img  data-aos="fade-left"
     data-aos-offset="350"
     data-aos-easing="ease-in-sine"  src="9.png" alt="" />
    </div>
</div>

    </div>
  )
}
