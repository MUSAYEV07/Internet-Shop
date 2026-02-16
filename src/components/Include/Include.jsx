// src/components/Include/Include.jsx
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import React from "react";
import Slider from "react-slick";
import "./Include.css";

function Include() {
  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "40px",
    slidesToShow: 3,
    speed: 500,
    arrows: true,
    dots: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, centerPadding: "30px" },
      },
      {
        breakpoint: 600,
        settings: { slidesToShow: 1, centerPadding: "20px" },
      },
    ],
  };

  const slides = [
    {
      title: "Versace Sunglasses",
      desc: "Stylish sunglasses from Versace.",
      oldPrice: "$250.00",
      newPrice: "$200.00",
      discount: "-20%",
      img: "/src/pages/images/versace.png",
    },
    {
      title: "Zara Jacket",
      desc: "Premium jacket for everyday wear.",
      oldPrice: "$120.00",
      newPrice: "$96.00",
      discount: "-20%",
      img: "/src/pages/images/zara.png",
    },
    {
      title: "Gucci Bag",
      desc: "Luxury handbag with high-quality leather.",
      oldPrice: "$350.00",
      newPrice: "$280.00",
      discount: "-20%",
      img: "/src/pages/images/gucci.png",
    },
    {
      title: "Prada Shoes",
      desc: "Comfortable and stylish Prada sneakers.",
      oldPrice: "$400.00",
      newPrice: "$320.00",
      discount: "-20%",
      img: "/src/pages/images/prada.png",
    },
    {
      title: "Calvin Klein Watch",
      desc: "Elegant watch with leather strap.",
      oldPrice: "$200.00",
      newPrice: "$160.00",
      discount: "-20%",
      img: "/src/pages/images/calvinklein.png",
    },
    {
      title: "Travel Backpack",
      desc: "Durable backpack for travel and daily use.",
      oldPrice: "$80.00",
      newPrice: "$64.00",
      discount: "-20%",
      img: "/src/pages/images/backpack.png",
    },
  ];

  return (
    <div className="container">
      <div className="slider-container">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div className="slide" key={index}>
              <img src={slide.img} alt={slide.title} />
              <h3>{slide.title}</h3>
              <p>{slide.desc}</p>
              <div className="prices">
                <span>{slide.oldPrice}</span>
                <span className="new">{slide.newPrice}</span>
                <span className="discount">{slide.discount}</span>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default Include;