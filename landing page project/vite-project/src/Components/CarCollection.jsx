import React from "react";
import img1 from "../assets/i8 roadster.jpeg"
import img2 from '../assets/m5 com.jpeg'
import img3 from '../assets/x6.jpeg'
import img4 from '../assets/z4.jpeg'
// import img5 from '../assets/m5 com.jpeg'

function CarCollection() {
  const cars = [
    {
      name: "BMW i8 Roadster",
      price: "$101,975",
      img: img1,
    },
    {
      name: "BMW M5 Competition",
      price: "$121,975",
      img: img2,
    },
    {
      name: "BMW X6 2024",
      price: "$201,975",
      img:img3,
    },
    {
      name: "BMW Z4 M40i",
      price: "$91,975",
      img: img4,
    },
  ];

  return (
    <section className="collection-section" id="collection">
      <h2>Our Collection Of Cars</h2>

      <div className="car-grid">
        {cars.map((car, index) => (
          <div className="car-card" key={index}>
            <img src={car.img} alt={car.name} />
            <div className="car-card-content">
              <h3>{car.name}</h3>
              <p>{car.price}</p>
              <button
                style={{
                  marginTop: "10px",
                  backgroundColor: "#007bff",
                  color: "#fff",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CarCollection;
