import React from "react";
import "./Style.css";
import styleImg1 from "./images/rasm1.png";
import styleImg2 from "./images/rasm2.png"

function Style() {
  return (
    <section className="style-section">
      <div className="container">
        <div className="style-container">
          <h2 className="style-title">
            BROWSE BY DRESS STYLE
          </h2>

          <div className="style-cards">
            <div className="style-card">
                <h2 className="style-card-title">
                    Cosual
                </h2>
              <img
                src={styleImg1}
                alt="Casual"
                className="style-img"
              />
            </div>
            <div className="formal">
                <h2 className="style-card-title">
                    Formal
                </h2>
              <img
                src={styleImg2}
                alt="Formal"
                className="style-img"
              />
            </div>
            <br />
            <div className="formal">
                <h2 className="style-card-title">
                    Formal
                </h2>
              <img
                src={styleImg2}
                alt="Formal"
                className="style-img"
              />
            </div>
             <div className="style-card">
                <h2 className="style-card-title">
                    Cosual
                </h2>
              <img
                src={styleImg1}
                alt="Casual"
                className="style-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Style;