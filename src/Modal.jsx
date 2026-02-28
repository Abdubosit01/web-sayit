import React from "react";
import Input from "./Input";
import "./Modal.css";
export default function Modal({ onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
      
        onClick={(e) => e.stopPropagation()}
      >
        <Input />
      </div>
    </div>
  );
}