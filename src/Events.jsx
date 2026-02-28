import React, { useState } from 'react'
import './Events.css'
import Modal3 from './Modal3';

export default function Events() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({});

  const openModal = (data) => {
    setModalData(data);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <div>
<div className="Latest">
    <h2 data-aos="fade-up"
     data-aos-duration="3800">Latest Events</h2>
    <h3 data-aos="fade-up"
     data-aos-duration="4000">DO NOT MISS</h3>
    <img data-aos="fade-up"
     data-aos-duration="4200" src="11.png" alt="" />
</div>

    <div className="box6">
        <div data-aos="flip-left" className="card">
          <img src='32.png' alt='' />
          <div className="body">
            <h4>Daily Special Foods n fh Your  <br /> Health</h4>
            <p>Michael Knight a young loner on a crusade <br /> to champion the cause of the innocent.</p>
            <p className='olov'> Posted Dec 20,2016 10:23 am</p>
            <button onClick={() => openModal({
              img: '32.png',
              title: 'Daily Special Foods n fh Your Health',
              description: 'Michael Knight a young loner on a crusade to champion the cause of the innocent.',
              posted: 'Posted Dec 20,2016 10:23 am'
            })}>BOK NOW</button>
          </div>
        </div>

        <div data-aos="flip-left" className="card">
          <img src='33.png' alt='' />
          <div className="body">
            <h4>The Spiecialy Chicken Fry With <br /> RiceFood</h4>
            <p>Michael Knight a young loner on a crusade <br /> to champion the cause of the innocent.</p>
            <p className='olov'> Posted Mar 21,2016 12:00 pm</p>
            <button onClick={() => openModal({
              img: '33.png',
              title: 'The Spiecialy Chicken Fry With RiceFood',
              description: 'Michael Knight a young loner on a crusade to champion the cause of the innocent.',
              posted: 'Posted Mar 21,2016 12:00 pm'
            })}>BOK NOW</button>
          </div>
        </div>

        <div data-aos="flip-left" className="card">
          <img src='34.png' alt='' />
          <div className="body">
            <h4>Drinks With GarnishFried <br /> Tomato Chosey</h4>
            <p>Michael Knight a young loner on a crusade <br /> to champion the cause of the innocent.</p>
            <p className='olov'> Posted Mar 12,2016 02:30 pm</p>
            <button onClick={() => openModal({
              img: '34.png',
              title: 'Drinks With GarnishFried Tomato Chosey',
              description: 'Michael Knight a young loner on a crusade to champion the cause of the innocent.',
              posted: 'Posted Mar 12,2016 02:30 pm'
            })}>BOK NOW</button>
          </div>
        </div>
      </div>
    
      {/* Modal */}
      <Modal3 isOpen={modalOpen} onClose={closeModal} data={modalData} />

<div className="box7">
<div className="Latest">
<h2 data-aos="fade-up"
     data-aos-duration="3800">Our Customer Says</h2>
    <h3  data-aos="fade-up"
     data-aos-duration="4000">TESTIMONIALS</h3>
    <img  data-aos="fade-up"
     data-aos-duration="4200" src="11.png" alt="" />
</div>
<div className="div7">

<p>These days are all Happy and Free. These days are all share them with me oh baby. Come and <br />
listen to a story about a man named Jed - a poor mountaineer barely kept his family fed. <br />
Here's the story of a lovely lady who was bringing up three very lovely girls.</p>
<img src="35.png" alt="" />
<h2>- Jhone Dheve</h2>
</div>
</div>

    </div>
  )
}
