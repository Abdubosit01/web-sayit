import React, { useState } from 'react';
import './Special.css';

export default function Special() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    table: "",
    time: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, table, time } = formData;

    if (!name || !phone || !table || !time) {
      alert("❌ Iltimos barcha maydonlarni to‘ldiring!");
      return;
    }

    const telegramToken = "8506757247:AAF9nqzMGFyCSxG8w1SyZrY546kfJMWO2rk";
    const chatId = "7448712294";
    const url = `https://api.telegram.org/bot${telegramToken}/sendMessage`;

    const message = `
📅 TABLE RESERVATION

👤 Name: ${name}
📞 Phone: ${phone}
🪑 Table: ${table}
⏰ Time: ${time}
    `;

    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ chat_id: chatId, text: message })
    })
      .then(res => res.json())
      .then(() => {
        alert("✅ Reservation sent!");
        setFormData({ name: "", phone: "", table: "", time: "" });
      })
      .catch(() => alert("❌ Xatolik yuz berdi!"));
  };

  return (
    <div>
      <div className="box3">
        <img className='pazishn' src="20.png" alt="" />
        <div className="week">
          <h2 data-aos="fade-up" data-aos-duration="3800">This Week Special</h2>
          <h3 data-aos="fade-up" data-aos-duration="4000">MENU CARD</h3>
          <img data-aos="fade-up" data-aos-duration="4200" src="11.png" alt="" />
        </div>
      </div>

      <div className="box4">
        <div data-aos="fade-right" data-aos-offset="300" data-aos-easing="ease-in-sine" className="menu">
          <img src="21.png" alt="" />
          <div className="t">
            <b>PORK SHIRMP MULTIGRAIN</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p></p>
          <b>$ 55</b>
        </div>
        <div data-aos="fade-left" data-aos-offset="300" data-aos-easing="ease-in-sine" className="menu">
          <img src="22.png" alt="" />
          <div className="t">
            <b>VEGITABLE TOMAT MIXERFROOT</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p></p>
          <b>$ 69</b>
        </div>
        <div data-aos="fade-right" className="menu">
          <img src="23.png" alt="" />
          <div className="t">
            <b>TACO RESIPIE WITHOF SLIZER</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p></p>
        </div>
        <div data-aos="fade-left" className="menu">
          <img src="24.png" alt="" />
          <div className="t">
            <b>STRAWBERRY BIMIXED FRUITE</b>
            <p>Strawberry,cheese,Mushroom,Fruites</p>
          </div>
          <p></p>
          <b>$ 39</b>
        </div>
        <div data-aos="fade-right" className="menu">
          <img src="25.png" alt="" />
          <div className="t">
            <b>EGG VEGITABLE FRUITE SALENTE</b>
            <p>Egg,cheese,Mushroom,Vegitables</p>
          </div>
          <p></p>
          <b>$ 27</b>
        </div>
        <div data-aos="fade-left" className="menu">
          <img src="26.png" alt="" />
          <div className="t">
            <b>PORK SHIRMP MULTIGRAIN</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p></p>
          <b>$ 55</b>
        </div>
        <div data-aos="fade-right" className="menu">
          <img src="27.png" alt="" />
          <div className="t">
            <b>VEGITABLE TOMAT MIXERFROOT</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p></p>
          <b>$ 69</b>
        </div>
        <div data-aos="fade-left" className="menu">
          <img src="28.png" alt="" />
          <div className="t">
            <b>TACO RESIPIE WITHOF SLIZER</b>
            <p>Vegitables,cheese,Mushroom,Grill Items</p>
          </div>
          <p></p>
        </div>
        <div data-aos="fade-right" className="menu">
          <img src="24.png" alt="" />
          <div className="t">
            <b>STRAWBERRY BIMIXED FRUITE</b>
            <p>Strawberry,cheese,Mushroom,Fruites</p>
          </div>
          <p></p>
          <b>$ 39</b>
        </div>
        <div data-aos="fade-left" className="menu">
          <img src="29.png" alt="" />
          <div className="t">
            <b>ICE CREAM COOLDRINKS SANTEY</b>
            <p>Egg,cheese,Mushroom,Vegitables</p>
          </div>
          <p></p>
          <b>$ 27</b>
        </div>
        <img className='garimdori' src="30.png" alt="" />
      </div>

      <div className="bacimg">
        <div className="bac">
          <h2 data-aos="fade-up" data-aos-duration="3800">Book Your Table</h2>
          <h3 data-aos="fade-up" data-aos-duration="4000">MAKE A RESERVATION</h3>
        </div>

        {/* 🔥 Bu yerda input4 form */}
        <form className="input4" onSubmit={handleSubmit}>
          <input
            data-aos="fade-up"
            data-aos-duration="3000"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name *"
          />
          <input
            data-aos="fade-up"
            data-aos-duration="3000"
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone Number *"
          />
          <input
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
            type="text"
            name="table"
            value={formData.table}
            onChange={handleChange}
            placeholder="Choose Your Table *"
          />
          <input
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
            type="text"
            name="time"
            value={formData.time}
            onChange={handleChange}
            placeholder="Choose Your Time *"
          />
          <button
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
            type="submit"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  );
}