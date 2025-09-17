import React, { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!search.trim()) return;
    setLoading(true);

    fetch(
      `https://emoji-api.com/emojis?search=${encodeURIComponent(
        search
      )}&access_key=3b4db9d5f7353bda3ef39c7ff6d7c1961323ab9e`
    )
      .then((res) => res.json())
      .then((data) => {
        setLoading(false);

        if (data.length > 0) {
          openEmojiWindow(data, 0); // open popup starting from first emoji
        } else {
          alert("No emojis found 😢");
        }
      })
      .catch((err) => {
        console.error("Error fetching emojis:", err);
        setLoading(false);
      });
  };

  // Function to open new popup window
  const openEmojiWindow = (data, index) => {
    let currentIndex = index;

    // Center the popup window on screen
    const width = 400;
    const height = 300;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    const popup = window.open(
      "",
      "_blank",
      `width=${width},height=${height},left=${left},top=${top},scrollbars=no,resizable=no`
    );

    const renderEmoji = () => {
      popup.document.body.innerHTML = `
        <div style="
          display:flex;
          flex-direction:row;
          align-items:center;
          justify-content:space-between;
          height:100%;
          width:100%;
          font-family:sans-serif;
        ">
          <button id="prevBtn" style="
            font-size:2rem;
            background:none;
            border:none;
            cursor:pointer;
            padding:20px;
          ">⬅</button>
          
          <div style="text-align:center;flex:1;">
            <h1 style="font-size:4rem;margin:0;">${data[currentIndex].character}</h1>
            <p style="margin-top:10px;font-size:1rem;">${data[currentIndex].unicodeName}</p>
          </div>
          
          <button id="nextBtn" style="
            font-size:2rem;
            background:none;
            border:none;
            cursor:pointer;
            padding:20px;
          ">➡</button>
        </div>
      `;

      popup.document.getElementById("prevBtn").onclick = () => {
        if (currentIndex > 0) {
          currentIndex--;
          renderEmoji();
        }
      };

      popup.document.getElementById("nextBtn").onclick = () => {
        if (currentIndex < data.length - 1) {
          currentIndex++;
          renderEmoji();
        }
      };
    };

    renderEmoji();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="App">
      <h1>🔎 Emoji Search App</h1>

      <input
        type="text"
        placeholder="Type emoji name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleKeyPress}
        className="search-input"
      />

      <button onClick={handleSearch} className="search-btn">
        Search
      </button>

      {loading && <p>Loading...</p>}
    </div>
  );
}

export default App;
