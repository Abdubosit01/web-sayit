import React from "react";
import "./Modal3.css";

export default function Modal3({ isOpen, onClose, data }) {
  if (!isOpen || !data) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <img src={data.img} alt={data.title || "Modal Image"} />
        <div className="modal-text">
          <h2>{data.title}</h2>
          <p>{data.description}</p>
          <p className="olov">{data.posted}</p>
          <button className="order-btn">Order Now</button>
        </div>
      </div>
    </div>
  );
}