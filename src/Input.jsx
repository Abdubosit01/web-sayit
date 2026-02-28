import React, { useState } from "react";
import "./Input.css";

export default function Input() {
  const [data, setData] = useState({
    name: "",
    phone: "",
    address: "",
    orderType: "",
    comment: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !data.name ||
      !data.phone ||
      !data.address ||
      !data.orderType ||
      !data.comment
    ) {
      alert("❌ Siz ma'lumotlarni to'liq kiritmadingiz!");
      return;
    }

    const telegramToken = "8623577675:AAEb-wps1PsRVi76e5xBdJFsIRQuM_Pzyak";
    const chatId = "7448712294";
    const url = `https://api.telegram.org/bot${telegramToken}/sendMessage`;

    const message = `
🍔 YANGI ZAKAZ!

👤 Ism: ${data.name}
📞 Telefon: ${data.phone}
🚚 Zakaz turi: ${data.orderType}
📍 Manzil: ${data.address}
📝 Izoh: ${data.comment}
    `;

    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        chat_id: chatId,
        text: message,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("✅ Zakaz yuborildi!");
        setData({
          name: "",
          phone: "",
          address: "",
          orderType: "",
          comment: "",
        });
      })
      .catch(() => {
        alert("❌ Xatolik yuz berdi!");
      });
  };

  return (
    <form className="order-form" onSubmit={handleSubmit}>
      <h2 className="form-title">🍽️ Buyurtma berish</h2>

      <div className="input-group">
        <label>Ismingiz</label>
        <input type="text" name="name" value={data.name} onChange={handleChange} placeholder="Name"/>
      </div>

      <div className="input-group">
        <label>Telefon</label>
        <input type="text" name="phone" value={data.phone} onChange={handleChange} placeholder="+998..."/>
      </div>

      <div className="input-group">
        <label>Zakaz turi</label>
        <select name="orderType" value={data.orderType} onChange={handleChange}>
          <option value="">Tanlang</option>
          <option value="Yetkazib berish">Yetkazib berish</option>
          <option value="Olib ketish">Olib ketish</option>
        </select>
      </div>

      <div className="input-group">
        <label>Manzil</label>
        <input type="text" name="address" value={data.address} onChange={handleChange} placeholder="Manzilingizni kiriting" />
      </div>

      <div className="input-group">
        <label>Izoh</label>
        <textarea name="comment" value={data.comment} onChange={handleChange} placeholder="Buyurtma haqida malumot" />
      </div>

      <button type="submit" className="submit-btn">
        Zakaz berish
      </button>
    </form>
  );
}