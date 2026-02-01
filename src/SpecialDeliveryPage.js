import React from "react";
import { useNavigate } from "react-router-dom";
import "./SpecialDeliveryPage.css";

const SpecialDeliveryPage = () => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/valentineapp");
  };

  return (
    <div className="special-delivery-container">
      <div className="special-delivery-card">
        <h1 className="special-delivery-title">
          Hello Handsome, <h3>Special delivery for you! 💌</h3>
        </h1>

        <h3 className="delivery-title">
          <button onClick={handleButtonClick} className="link-style">
            Open Your Gift!!! 🎁
          </button>
        </h3>
      </div>
    </div>
  );
};

export default SpecialDeliveryPage;
