import React, { useEffect } from "react";
import "./About2.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function About2() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);


  

  return (
    <div>
      <header className="head1">
        <div className="max">
          <h1>MAX</h1>
          <h3>RESTAURANT</h3>
        </div>
        <nav>
          <a href="/">HOME</a>
          <a href="/about">ABOUT</a>
      
          <a href="/pages">SERVICES</a>
    

          <a href="/blog">BLOG</a>
          <a href="contact">CONTACT</a>
        </nav>
      </header>


       <div data-aos="fade-up" className="ortaol">
<div className="uch">    <h3>ABOUT</h3>
    <div className="COMS">
    <b>  <a href="/">HOME </a> </b><div className="starel">/</div> <a href="/about">ABOUT</a>
    </div></div>
  </div>

      <div className="box">
        <div className="text">
          <h2
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            <span>a</span>bout
          </h2>
          <h3
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            WE ARE THE BEST QUALITY AND <br />
            TRADITIONAL RESTAURANT
          </h3>
          <img
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
            src="2.png"
            alt=""
          />
          <p
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            These days are all Happy and Free. These days are all share them
            with me oh baby...
          </p>
          <p
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            Now the world don't move to the beat of just one drum...
          </p>
          <div
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
            className="imglar"
          >
            <img src="3.png" alt="" />
            <img src="4.png" alt="" />
            <div
              data-aos="fade-right"
              data-aos-offset="300"
              data-aos-easing="ease-in-sine"
              className="icon"
            >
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
          <img
            data-aos="fade-left"
            data-aos-offset="350"
            data-aos-easing="ease-in-sine"
            src="8.png"
            alt=""
          />
          <img
            data-aos="fade-left"
            data-aos-offset="350"
            data-aos-easing="ease-in-sine"
            src="9.png"
            alt=""
          />
        </div>
      </div>


           <div className="box2">
        <div className="sot">
          <h2 data-aos="fade-up" data-aos-duration="3800">
            Counters
          </h2>
          <h3 data-aos="fade-up" data-aos-duration="4000">
            WE ARE DELICIOUS RESTAURANT
          </h3>
          <img
            data-aos="fade-up"
            data-aos-duration="4100"
            src="11.png"
            alt=""
          />
        </div>

        <div className="cards">
          <div data-aos="fade-up" data-aos-duration="2600" className="dc">
            <img src="16.png" alt="" />
            <h4>4372</h4>
            <b>CHICKEN SERVED</b>
          </div>

          <div data-aos="fade-up" data-aos-duration="2700" className="dc">
            <img src="17.png" alt="" />
            <h4>3795</h4>
            <b>FISH FRIED</b>
          </div>

          <div data-aos="fade-up" data-aos-duration="2900" className="dc">
            <img src="18.png" alt="" />
            <h4>384</h4>
            <b>OUR CHEFS</b>
          </div>

          <div data-aos="fade-up" data-aos-duration="3000" className="dc">
            <img src="19.png" alt="" />
            <h4>1678</h4>
            <b>SOUP SERVED</b>
          </div>
        </div>
      </div>
      
      <footer className="foot">
        <div className="box10">
          <div data-aos="fade-up" data-aos-duration="3000" className="cardchka">
            <h5>ABOUT US</h5>
            <img src="38.png" alt="" />
            <p>
              The Love Boat soon will be making an <br />
              other run. The Love Boat prompt mises <br />
              some to thing for everyone. our Speed <br />
              Racer. Going Speed Racer to best.
            </p>
            <div className="vector">
              <div className="tor">
                <img src="39.png" alt="" />
              </div>
              <div className="tor">
                <img src="40.png" alt="" />
              </div>
              <div className="tor">
                <img src="41.png" alt="" />
              </div>
              <div className="tor">
                <img src="42.png" alt="" />
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-duration="3300" className="cardchka">
            <h5>QUICK LINKS</h5>
            <img src="38.png" alt="" />
            <div className="hom">
              <img src="43.png" alt="" />
              <a href="/">HOME</a>
            </div>

            <div className="hom">
              <img src="43.png" alt="" />
              <a href="/pages">MENU</a>
            </div>

            <div className="hom">
              <img src="43.png" alt="" />
              <a href="/about">ABOUT</a>
            </div>

            <div className="hom">
              <img src="43.png" alt="" />
              <a href="/blog">BLOG</a>
            </div>

            <div className="hom">
              <img src="43.png" alt="" />
              <a href="/contact">CONTACT</a>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-duration="3600" className="cardchka">
            <h5>WORKING TIME</h5>
            <img src="38.png" alt="" />
            <p>Monday - Tuesday ------ 09.00 - 22.00</p>
            <p>Wednesday ------ 08.30 - 20.30</p>
            <p>Thursday - Friday ------ 09.45 - 19.55</p>
            <p>Saturday ------ 10.00 - 20.45</p>
            <p>Sunday ------ 08.00 - 19.10</p>
            <p>Public Holidays ------ Closed</p>
          </div>

          <div data-aos="fade-up" data-aos-duration="3900" className="cardchka">
            <h5>MENU CATEGORIES</h5>
            <img src="38.png" alt="" />
            <div className="men">
              <img src="44.png" alt="" />
              <b>APPETIZERS</b>
            </div>

            <div className="men">
              <img src="44.png" alt="" />
              <b>BREAKFAST</b>
            </div>

            <div className="men">
              <img src="44.png" alt="" />
              <b>LUNCH</b>
            </div>

            <div className="men">
              <img src="44.png" alt="" />
              <b>DINNER</b>
            </div>

            <div className="men">
              <img src="44.png" alt="" />
              <b>MEAT & FISH</b>
            </div>

            <div className="men">
              <img src="44.png" alt="" />
              <b>SOUPS</b>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
