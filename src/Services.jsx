import React, { useEffect, useState } from "react";
import "./Services.css";
import AOS from "aos";
import "aos/dist/aos.css";
import Modal from "./Modal";

export default function Services() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div>
      <div className="box1">
        <img src="10.png" alt="" className="ortada" />

        <div className="ser">
          <h2 data-aos="fade-up" data-aos-duration="3200">
            Services
          </h2>
          <h3 data-aos="fade-up" data-aos-duration="3400">
            OUR SPECIALITIES
          </h3>
          <img
            data-aos="fade-up"
            data-aos-duration="3600"
            src="11.png"
            alt=""
          />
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

          {/* Shu tarzda barcha 16 kartani saqlang ... */}

          {/* Modal */}
          {modalOpen && <Modal onClose={() => setModalOpen(false)} />}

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

          {/* 2 */}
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

          {/* 3 */}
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

          {/* 4 */}
          <div
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="3000"
            className="buyurtma"
          >
            <div className="rasmBox">
              <img
                src="https://media.istockphoto.com/id/673909238/photo/grilled-beef-steak.jpg?s=612x612&w=0&k=20&c=QpQzHAbx7jaUUl9WzSrWpmgcwwF9aC-2kkE5tEunUp8="
                alt="Grilled Beef Steak"
              />
              <div className="hoverBox">
                <h4>ORDER NOW</h4>
                <p>CALL</p>
                <h6>1800 121 9420</h6>
                <button onClick={() => setModalOpen(true)}>BUY</button>
              </div>
            </div>
            <h3>GRILLED BEEF STEAK</h3>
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
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjzCzDIGZsIvziTxtPJQ72knMjjfdHheF65g&s"
                alt="Burger Meal"
              />
              <div className="hoverBox">
                <h4>ORDER NOW</h4>
                <p>CALL</p>
                <h6>1800 121 9420</h6>
                <button onClick={() => setModalOpen(true)}>BUY</button>
              </div>
            </div>
            <h3>BURGER MEAL</h3>
          </div>

          {/* 6 */}
          <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
            <div className="rasmBox">
              <img
                src="https://img.freepik.com/free-photo/chicken-leg-served-with-mashed-potatoes-sour-cream_7502-7082.jpg?semt=ais_user_personalization&w=740&q=80"
                alt="Chicken with Potatoes"
              />
              <div className="hoverBox">
                <h4>ORDER NOW</h4>
                <p>CALL</p>
                <h6>1800 121 9420</h6>
                <button onClick={() => setModalOpen(true)}>BUY</button>
              </div>
            </div>
            <h3>CHICKEN WITH POTATOES</h3>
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
                src="https://img.freepik.com/premium-photo/vertical-shot-serving-seafood-dish-restaurant-kitchen-table_926199-2759638.jpg"
                alt="Seafood Platter"
              />
              <div className="hoverBox">
                <h4>ORDER NOW</h4>
                <p>CALL</p>
                <h6>1800 121 9420</h6>
                <button onClick={() => setModalOpen(true)}>BUY</button>
              </div>
            </div>
            <h3>SEAFOOD PLATTER</h3>
          </div>

          {/* 8 */}
          <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
            <div className="rasmBox">
              <img
                src="https://img.freepik.com/premium-photo/gourmet-mushroom-dishes-served-fancy-restaurant_1079150-371525.jpg"
                alt="Mushroom Dish"
              />
              <div className="hoverBox">
                <h4>ORDER NOW</h4>
                <p>CALL</p>
                <h6>1800 121 9420</h6>
                <button onClick={() => setModalOpen(true)}>BUY</button>
              </div>
            </div>
            <h3>MUSHROOM DISH</h3>
          </div>

          {/* 9 */}
          <div
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="3000"
            className="buyurtma"
          >
            <div className="rasmBox">
              <img
                src="https://img.freepik.com/free-photo/front-view-fried-meat-asparagus-with-mashed-potatoes-herbs-plate_141793-6093.jpg?semt=ais_user_personalization&w=740&q=80"
                alt="Fried Meat with Asparagus"
              />
              <div className="hoverBox">
                <h4>ORDER NOW</h4>
                <p>CALL</p>
                <h6>1800 121 9420</h6>
                <button onClick={() => setModalOpen(true)}>BUY</button>
              </div>
            </div>
            <h3>FRIED MEAT WITH ASPARAGUS</h3>
          </div>

          {/* 10 */}
          <div data-aos="fade-up" data-aos-duration="2500" className="buyurtma">
            <div className="rasmBox">
              <img
                src="https://media.istockphoto.com/id/182409111/photo/shrimp-and-beef-skewers.jpg?s=612x612&w=0&k=20&c=FEw5fJcT787lPMBTBsT68RgBZN64x8XQkR1xy7B9NXk="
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

          {/* Modal */}
          {modalOpen && <Modal onClose={() => setModalOpen(false)} />}

          <div
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="3000"
            className="buyurtma"
          >
            <div className="rasmBox">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjzCzDIGZsIvziTxtPJQ72knMjjfdHheF65g&s"
                alt="Burger Meal"
              />
              <div className="hoverBox">
                <h4>ORDER NOW</h4>
                <p>CALL</p>
                <h6>1800 121 9420</h6>
                <button onClick={() => setModalOpen(true)}>BUY</button>
              </div>
            </div>
            <h3>BURGER MEAL</h3>
          </div>
        </div>
        {modalOpen && <Modal onClose={() => setModalOpen(false)} />}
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
    </div>
  );
}
