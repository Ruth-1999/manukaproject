import "./App.css";
import "./";
import React, { useState } from "react";

const ManukaHoney = () => {
  const [showInfo, setShowInfo] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  return (
    <div>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="logo-image">
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.1eT7Zlr3au7z9sLtirxWvwHaHa?pid=Api&P=0&h=180"
              alt="logo"
            />
          </div>

          {/* Hamburger Icon */}
          <div className="hamburger" onClick={toggleMenu}>
            <div className="bar"></div>
            <div className="bar"></div>
            <div className="bar"></div>
          </div>

          {/* Menu Links */}
          <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
            <li>Shop</li>
            <li>Explore</li>
            <li>About</li>
            <li>Rewards</li>
            <li>Contact</li>
          </ul>

          <div className="cart-icon">🛒</div>
        </div>
      </nav>

      <div className="container">
        <div className="product-header">
          <img
            src="https://m.media-amazon.com/images/I/811YfgEdnnL._SL1500_.jpg"
            alt="Manuka Honey"
            className="product-image"
          />
          <div className="product-info">
            <h2>Manuka Honey</h2>
            <p>
              <strong>UMF™</strong> 24+
            </p>
            <p>
              <strong>MGO</strong> 1122+
            </p>
            <button onClick={() => setShowInfo(!showInfo)}>
              What is UMF and MGO?
            </button>
            {showInfo && (
              <div className="info-box">
                <h4>UMF</h4>
                <p>UMF is the strength and purity rating of Manuka honey.</p>
                <h4>MGO</h4>
                <p>
                  MGO is the natural compound that gives antibacterial strength.
                </p>
                <p>The higher the number, the more potent the honey.</p>
              </div>
            )}
          </div>
        </div>

        <div className="desktop-extra">
          <div className="optimise-header">
            <p>The optimiser</p>
          </div>

          <p>
            For those times in life when quality comes first. This pure UMF™ 24+
            Manuka Honey is powerfully active sourced from wild and rugged area
            from around Newzealand. It has full delicious flavour and your body
            will love you for it.
          </p>
          <div>
            <p>size(select one)</p>
            <img
              className="size-image"
              src="https://tse2.mm.bing.net/th/id/OIP.gcOq1jRd2qD7rEpwuqxt-AHaHa?pid=Api&P=0&h=180"
              alt="one"
            />
            <img
              className="size-image"
              src="https://tse1.mm.bing.net/th/id/OIP.Gnne8wcXmUZDYNpqHpsoGAHaHa?pid=Api&P=0&h=180"
              alt="two"
            />
            <img
              className="size-image"
              src="https://tse3.mm.bing.net/th/id/OIP.H3o7sSUme-cAyifGxaFsiAHaHa?pid=Api&P=0&h=180"
              alt="three"
            />
            <img
              className="size-image"
              src="https://tse3.mm.bing.net/th/id/OIP.RxGkkdcgUePi2GaMd6tkagHaHa?pid=Api&P=0&h=180"
              alt="four"
            />
          </div>
          <div>
            <p>Payment option (select one) </p>
          </div>
          <div className="price-section">
            <div>
              <button className="price-box">
                one-time purchase $55.54 USD
              </button>
            </div>
            <div>
              <button className="price-box-2">
                Subscribe & Save 20%: $44.70 USD
              </button>
            </div>
          </div>

          <button className="add-to-cart">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ManukaHoney;
