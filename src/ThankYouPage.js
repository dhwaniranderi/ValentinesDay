import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import "./ThankYouPage.css";

const ThankYouPage = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [windowHeight, setWindowHeight] = useState(window.innerHeight);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setWindowHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleSendHug = () => {
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <div className="thank-you-container">
      <Confetti
        width={windowWidth}
        height={windowHeight}
        recycle={true}
        numberOfPieces={300}
        gravity={0.05}
        initialVelocityX={5}
        initialVelocityY={5}
        colors={["#ff3366", "#ff4f81", "#ffb6c1", "#f7a6c4"]}
      />

      <div className="thank-you-card">
        <h1 className="thank-you-title">
          Thank you for being my Valentine! ❤️
        </h1>

        <p className="thank-you-message">
          You are truly loved and appreciated! 💖
        </p>

        <div className="thank-you-button-container">
          <button className="thank-you-button" onClick={handleSendHug}>
            Send a Hug 🤗
          </button>
        </div>

        {showPopup && (
          <div className="hug-popup">
            <p>
              Hug Sent! <br />💋 XOXO 💋
            </p>
            <img
              src="/images/teddy.gif"
              alt="Teddy Hugging"
              className="popup-hug-gif"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ThankYouPage;
