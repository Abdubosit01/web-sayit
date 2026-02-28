import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import AOS from "aos";
import './Services2.css'
import "aos/dist/aos.css";
export default function Services2() {
  const [modalOpen, setModalOpen] = useState(false);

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

      <div data-aos="fade-up" className="ortaol">
        <div className="uch">
          {" "}
          <h3>ABOUT</h3>
          <div className="COMS">
            <b>
              {" "}
              <a href="/">HOME </a>{" "}
            </b>
            <div className="starel">/</div> <a href="/about">SERVICES</a>
          </div>
        </div>
      </div>
      <div className="ser">
        <h2 data-aos="fade-up" data-aos-duration="3200">
          Services
        </h2>
        <h3 data-aos="fade-up" data-aos-duration="3400">
          OUR SPECIALITIES
        </h3>
        <img data-aos="fade-up" data-aos-duration="3600" src="11.png" alt="" />
      </div>
      <div className="shrinli">
        {/* 1 */}
        <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
          <div className="rasmBox">
            <img src="12.png" alt="" />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>SANDWICHES</h3>
        </div>

        {/* 2 */}
        <div
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="3000"
          className="buyurtma"
        >
          <div className="rasmBox">
            <img src="13.png" alt="" />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>PIZZA</h3>
        </div>

        {/* 3 */}
        <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
          <div className="rasmBox">
            <img src="14.png" alt="" />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>CHERS TRAWBERRY</h3>
        </div>

        {/* 4 */}
        <div
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="3000"
          className="buyurtma"
        >
          <div className="rasmBox">
            <img src="15.png" alt="" />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>TACO RESIPIE</h3>
        </div>

        {/* 5 */}
        <div
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="3000"
          className="buyurtma"
        >
          <div className="rasmBox">
            <img
              src="https://media.istockphoto.com/id/673909238/photo/grilled-beef-steak.jpg?s=612x612&w=0&k=20&c=QpQzHAbx7jaUUl9WzSrWpmgcwwF9aC-2kkE5tEunUp8="
              alt=""
            />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>Grilled Beef Steak</h3>
        </div>

        {/* 6 */}
        <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
          <div className="rasmBox">
            <img
              src="https://www.bhf.org.uk/-/media/images/information-support/heart-matters/2020/june-2020/restaurant-style-recipes/tuna_steak_620x400.jpg?rev=8e89f93ef6c7474083653bfa78c16a0a&la=en&h=400&w=620&hash=5309C9457B2C88A97F3A0B314B84918E"
              alt="Tuna Steak"
            />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>TUNA STEAK</h3>
        </div>

        {/* 7 */}
        <div
          data-aos="fade-down"
          data-aos-easing="linear"
          data-aos-duration="3000"
          className="buyurtma"
        >
          <div className="rasmBox">
            <img
              src="https://b.zmtcdn.com/data/pictures/0/21478120/4979d81d0e32c42055b60800a1736a4b_o2_featured_v2.jpg"
              alt="Italian Pizza"
            />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>ITALIAN PIZZA</h3>
        </div>

        {/* 8 */}
        <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
          <div className="rasmBox">
            <img
              src="https://s3-media0.fl.yelpcdn.com/bphoto/Wyb_EOo8vHqox7BxMMXeUw/348s.jpg"
              alt="Sushi Platter"
            />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>SUSHI PLATTER</h3>
        </div>

        {/* 9 (FIXED) */}
        <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
          <div className="rasmBox">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjzCzDIGZsIvziTxtPJQ72knMjjfdHheF65g&s"
              alt="Shrimp and Beef Skewers"
            />
            <div className="hoverBox">
              <h4>ORDER NOW</h4>
              <p>CALL</p>
              <h6>1800 121 9420</h6>
              <button onClick={() => setModalOpen(true)}>BUY</button>
            </div>
          </div>
          <h3>SHRIMP & BEEF SKEWERS</h3>
        </div>
      </div>

      {modalOpen && <Modal onClose={() => setModalOpen(false)} />}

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

      <div className="week">
        <h2 data-aos="fade-up" data-aos-duration="3800">
          This Week Special
        </h2>
        <h3 data-aos="fade-up" data-aos-duration="4000">
          MENU CARD
        </h3>
        <img data-aos="fade-up" data-aos-duration="4200" src="11.png" alt="" />
      </div>

      <div className="box4">
        <div
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="21.png" alt="" />
          <div className="t">
            <b>PORK SHIRMP MULTIGRAIN</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p>----------------</p>
          <b>$ 55</b>
        </div>

        <div
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="22.png" alt="" />
          <div className="t">
            <b>VEGITABLE TOMAT MIXERFROOT</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p>----------------</p>
          <b>$ 69</b>
        </div>

        <div
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="23.png" alt="" />
          <div className="t">
            <b>TACO RESIPIE WITHOF SLIZER</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p>----------------</p>
          <b>$ 43</b>
        </div>

        <div
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="24.png" alt="" />
          <div className="t">
            <b>strawberry bimixed fruite</b>
            <p>Strawberry,cheese,Mushroom,Fruites</p>
          </div>
          <p>----------------</p>
          <b>$ 39</b>
        </div>

        <div
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="25.png" alt="" />
          <div className="t">
            <b>EGG VEGITABLE FRUITE SALENTE</b>
            <p>Egg,cheese,Mushroom,Vegitables</p>
          </div>
          <p>----------------</p>
          <b>$ 27</b>
        </div>

        <div
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="26.png" alt="" />
          <div className="t">
            <b>PORK SHIRMP MULTIGRAIN</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p>----------------</p>
          <b>$ 55</b>
        </div>

        <div
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="27.png" alt="" />
          <div className="t">
            <b>VEGITABLE TOMAT MIXERFROOT</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p>----------------</p>
          <b>$ 69</b>
        </div>

        <div
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="28.png" alt="" />
          <div className="t">
            <b>TACO RESIPIE WITHOF SLIZER</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p>----------------</p>
          <b>$ 43</b>
        </div>

        <div
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="24.png" alt="" />
          <div className="t">
            <b>strawberry bimixed fruite</b>
            <p>Strawberry,cheese,Mushroom,Fruites</p>
          </div>
          <p>----------------</p>
          <b>$ 39</b>
        </div>

        <div
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          className="menu"
        >
          <img src="29.png" alt="" />
          <div className="t">
            <b>ICE CREAM COOLDRINKS SANTEY</b>
            <p>Egg,cheese,Mushroom,Vegitables</p>
          </div>
          <p>----------------</p>
          <b>$ 27</b>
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
