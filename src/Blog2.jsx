import React, { useEffect } from 'react'
import AOS from "aos";
import './Blog2.css'
import "aos/dist/aos.css";
export default function Blog2() {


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

      <div className="ols">
        {" "}
        <div className="box8">
          <div
            data-aos="fade-right"
            data-aos-offset="500"
            data-aos-easing="ease-in-sine"
            className="div2"
          >
            <img className="rt" src="36.png" alt="" />
            <div className="june">
              <div className="tax2">
                <h3>01</h3>
                <b>June</b>
              </div>
              <div className="plar">
                <h4>WE ARE BEST QUALITY SERVE RESTAURANT</h4>
                <div className="dfs">
                  <p> Posted </p>
                  <p>2016,10:23 am</p>
                  <p> 121th Street, Sidney VIC 3000</p>
                </div>
                <p>
                  The first mate and his Skipper too will do their very best to
                  make the <br /> <br />
                  others comfortable in their tropic island nest. All of them
                  had hair of <br /> <br />
                  gold like their mother the youngest one in curls. Come and
                  play.
                </p>
                <b>READ MORE</b>
              </div>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-offset="500"
            data-aos-easing="ease-in-sine"
            className="div2"
          >
            <img className="rt" src="37.png" alt="" />
            <div className="june">
              <div className="tax2">
                <h3>29</h3>
                <b>Aguest</b>
              </div>
              <div className="plar">
                <h4>SPECIAL GRIL RESIPIE RESTAURANT READY</h4>
                <div className="dfs">
                  <p> Posted </p>
                  <p>2016,12:00 am</p>
                  <p> 121th Street, Sidney VIC 3000</p>
                </div>
                <p>
                  The first mate and his Skipper too will do their very best to
                  make the <br />
                  <br />
                  others comfortable in their tropic island nest. All of them
                  had hair of
                  <br />
                  <br />
                  gold like their mother the youngest one in curls. Come and
                  play.
                </p>
                <b>READ MORE</b>
              </div>
            </div>
          </div>
        </div>
      </div>

      <img src="10.png" alt="" className="ortada" />

      <div className="Latest">
        <h2 data-aos="fade-up" data-aos-duration="3800">
          Latest Events
        </h2>
        <h3 data-aos="fade-up" data-aos-duration="4000">
          DO NOT MISS
        </h3>
        <img data-aos="fade-up" data-aos-duration="4200" src="11.png" alt="" />
      </div>
      <div className="box6">
        <div data-aos="flip-left" className="card">
          <img src="32.png" alt="" />
          <div className="body">
            <h4>
              Daily Special Foods n fh Your <br />
              Health
            </h4>
            <p>
              Michael Knight a young loner on a crusade <br />
              to champion the cause of the innocent.
            </p>

            <p className="olov"> Posted Dec 20,2016 10:23 am</p>
            <button>BOK NOOW</button>
          </div>
        </div>

        <div data-aos="flip-left" className="card">
          <img src="33.png" alt="" />
          <div className="body">
            <h4>
              The Spiecialy Chicken Fry With <br />
              RiceFood
            </h4>
            <p>
              Michael Knight a young loner on a crusade <br />
              to champion the cause of the innocent.
            </p>

            <p className="olov"> Posted Mar 21,2016 12:00 pm</p>
            <button>BOK NOOW</button>
          </div>
        </div>

        <div data-aos="flip-left" className="card">
          <img src="34.png" alt="" />
          <div className="body">
            <h4>
              Drinks With GarnishFried <br />
              Tomato Chosey
            </h4>
            <p>
              Michael Knight a young loner on a crusade <br />
              to champion the cause of the innocent.
            </p>

            <p className="olov"> Posted Mar 12,2016 02:30 pm</p>
            <button>BOK NOOW</button>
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
