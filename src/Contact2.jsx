import React, { useEffect } from 'react'
import AOS from "aos";

import "aos/dist/aos.css";
import Input from './Input';
export default function Contact2() {

    
          useEffect(() => {
            AOS.init({ duration: 1000, once: true });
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

      <div className="jo">
        {" "}
        <div data-aos="fade-up" className="ortaol">
          <div className="uch">
            {" "}
            <h3>ABOUT</h3>
            <div className="COMS">
              <b>
                {" "}
                <a href="/">HOME </a>{" "}
              </b>
              <div className="starel">/</div> <a href="/about">BLOG</a>
            </div>
          </div>
        </div>
      </div>

      <div className="bacimg">
        <div className="bac">
          <h2 data-aos="fade-up" data-aos-duration="3800">
            Book Your Table
          </h2>
          <h3 data-aos="fade-up" data-aos-duration="4000">
            MAKE A RESERVATION
          </h3>
        </div>

        <div className="input4">
          <input
            data-aos="fade-up"
            data-aos-duration="3000"
            type="text"
            placeholder="Name *"
          />
          <input
            data-aos="fade-up"
            data-aos-duration="3000"
            type="taxt"
            placeholder="Phone Number *"
          />
          <input
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
            type="text"
            placeholder="Choose Your Table *"
          />
          <input
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
            type="text"
            placeholder="Choose Your Time *"
          />
          <button
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
          >
            SUBMIT
          </button>
        </div>
      </div>

      <div className="box7">
        <div className="Latest">
          <h2 data-aos="fade-up" data-aos-duration="3800">
            Our Customer Says
          </h2>
          <h3 data-aos="fade-up" data-aos-duration="4000">
            TESTIMONIALS
          </h3>
          <img
            data-aos="fade-up"
            data-aos-duration="4200"
            src="11.png"
            alt=""
          />
        </div>
        <div className="div7">
          <p>
            These days are all Happy and Free. These days are all share them
            with me oh baby. Come and <br />
            listen to a story about a man named Jed - a poor mountaineer barely
            kept his family fed. <br />
            Here's the story of a lovely lady who was bringing up three very
            lovely girls.
          </p>
          <img src="35.png" alt="" />
          <h2>- Jhone Dheve</h2>
        </div>
      </div>

      <div
        data-aos="fade-zoom-in"
        data-aos-easing="ease-in-back"
        data-aos-delay="300"
        data-aos-offset="0"
        className="joylashuv"
      >
        <Input />
        <h2>Joylashuv</h2>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47938.14832982465!2d69.18334828213996!3d41.32769355442494!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b000ba1cfa7%3A0xb7ad0fa7104e06be!2sLali!5e0!3m2!1sru!2s!4v1771667694163!5m2!1sru!2s"
          width="600"
          height="450"
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <div className="inbt">
        <div className="ini">
          <h1
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
          >
            NEWS LETTER
          </h1>
          <p
            data-aos="fade-right"
            data-aos-offset="400"
            data-aos-easing="ease-in-sine"
          >
            Sign up with your email to get updates fresh updates about our
            events
          </p>
          <div
            data-aos="fade-right"
            data-aos-offset="600"
            data-aos-easing="ease-in-sine"
            className="btni"
          >
            <input type="text" placeholder="Enter Your Email Address" />
            <button> SIGN UP</button>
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
