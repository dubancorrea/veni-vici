import React, { useState } from 'react';
import './App.css';

// Your provided API Key
const API_KEY = "live_2bJye7wkuOsyhCgeQU4cGffK1bpuPUoBzQtD3ZoThYGRnauZpPQQnvsuO4VTcOqn";

function App() {
  const [currentCat, setCurrentCat] = useState(null);
  const [banList, setBanList] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const discoverNewCat = async () => {
    setLoading(true);
    const URL = `https://api.thecatapi.com/v1/images/search?has_breeds=1&api_key=${API_KEY}`;
    
    try {
      const response = await fetch(URL);
      const data = await response.json();
      const catData = data[0];

      // Safety check for breed data
      if (!catData || !catData.breeds || catData.breeds.length === 0) {
        return discoverNewCat(); 
      }

      const breed = catData.breeds[0];
      const attributes = [
        breed.name, 
        breed.origin, 
        breed.weight.imperial + " lbs",
        breed.life_span + " years"
      ];

      // Recursive Ban Logic
      const isBanned = attributes.some(attr => banList.includes(attr));

      if (isBanned) {
        discoverNewCat();
      } else {
        setCurrentCat(catData);
        setHistory((prev) => [catData, ...prev]);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  };

  const toggleBan = (value) => {
    setBanList(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  return (
    <div className="app-wrapper">
      {/* LEFT SIDEBAR: History */}
      <aside className="sidebar history-sidebar">
        <h3>Who have we seen so far?</h3>
        <div className="scroll-container">
          {history.map((cat, i) => (
            <div key={i} className="history-item">
              <img src={cat.url} alt="past cat" />
              <p>A {cat.breeds[0].name} cat from {cat.breeds[0].origin}</p>
            </div>
          ))}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="header">
          <h1>Veni Vici!</h1>
          <p>Discover cats from your wildest dreams!</p>
          <div className="emoji-bar">😸😻😼😽</div>
        </header>

        <section className="display-area">
          {currentCat ? (
            <div className="cat-card">
              <h2 className="cat-name">{currentCat.breeds[0].name}</h2>
              <div className="tag-container">
                <button onClick={() => toggleBan(currentCat.breeds[0].name)} className="attr-tag">
                  {currentCat.breeds[0].name}
                </button>
                <button onClick={() => toggleBan(currentCat.breeds[0].weight.imperial + " lbs")} className="attr-tag">
                  {currentCat.breeds[0].weight.imperial} lbs
                </button>
                <button onClick={() => toggleBan(currentCat.breeds[0].origin)} className="attr-tag">
                  {currentCat.breeds[0].origin}
                </button>
                <button onClick={() => toggleBan(currentCat.breeds[0].life_span + " years")} className="attr-tag">
                  {currentCat.breeds[0].life_span} years
                </button>
              </div>
              <img src={currentCat.url} alt="Random Cat" className="main-cat-img" />
            </div>
          ) : (
            <div className="welcome-card">
              <h3>Click the button below to start your journey!</h3>
            </div>
          )}
        </section>

        <button onClick={discoverNewCat} className="discover-btn" disabled={loading}>
          {loading ? "Searching..." : "🔀 Discover!"}
        </button>
      </main>

      {/* RIGHT SIDEBAR: Ban List */}
      <aside className="sidebar ban-sidebar">
        <h3>Ban List</h3>
        <p className="hint">Select an attribute in your listing to ban it</p>
        <div className="scroll-container">
          {banList.map((item, i) => (
            <button key={i} onClick={() => toggleBan(item)} className="ban-tag">
              {item}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default App;