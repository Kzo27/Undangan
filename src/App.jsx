import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import rawHtml from "./invitation.html?raw";
import { invitation as data } from "./data";
import SpriteIcon from "./components/SpriteIcon";
import "./style.css";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleOpen = () => {
    if (audioRef.current) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
    const popup = document.getElementById("invitationPopup");
    if (popup) {
      popup.style.transition = "transform 0.8s ease, opacity 0.8s ease";
      popup.style.transform = "translateY(-100vh)";
      popup.style.opacity = "0";
      setTimeout(() => { popup.style.display = "none"; }, 800);
    }
  };

  // Replace hardcoded clone text with values from data.js dynamically on render
  let htmlContent = rawHtml;
  htmlContent = htmlContent.replace(/<span class=\"_n1_kb73h_636\">[^<]+<\/span>/g, `<span class="_n1_kb73h_636">${data.partnerOne}</span>`);
  htmlContent = htmlContent.replace(/<span class=\"_n2_kb73h_637\">[^<]+<\/span>/g, `<span class="_n2_kb73h_637">${data.partnerTwo}</span>`);


  return (
    <div className="nika-app">
      <audio ref={audioRef} loop src={data.music} />

      <button className="nika-music" onClick={toggleMusic} aria-label="Putar/Jeda musik">
        <SpriteIcon id="gg-icon-musik-off" className="nika-music__icon" />
        <span>{isPlaying ? "Musik Aktif" : "Putar Musik"}</span>
      </button>

      <div
        className="nika-content is-open"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
        onClick={(e) => {
          const btn = e.target.closest("button");
          if (btn && btn.innerText.includes("Buka")) {
            handleOpen();
          }
        }}
      />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);

export default App;
