import { useState } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";

export default function App() {
  const [search, setSearch] = useState("");

  const exploreProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow"><Sparkles size={15} /> CURATED FINDS, EVERY DAY</span>
            <h1>Find the things<br />you’ll <em>love.</em></h1>
            <p>Explore a hand-picked world of everyday essentials, thoughtful details and little discoveries.</p>
            <button className="primary-button" onClick={exploreProducts}>
              Explore collection <ArrowDown size={17} />
            </button>
            <div className="hero-note"><span className="note-dot" /> A little inspiration goes a long way.</div>
          </div>
          <div className="hero-art" aria-label="Decorative product collage">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-card art-card-main">
              <div className="art-image"><span>✳</span></div>
              <div className="art-card-caption"><b>Everyday, elevated.</b><small>Discover something new</small></div>
            </div>
            <div className="art-sticker">GOOD<br />FINDS<br /><span>ONLY</span></div>
            <div className="art-mini mini-one">✦</div>
            <div className="art-mini mini-two">✳</div>
          </div>
        </section>
        <div className="ticker" aria-label="Store highlights">
          <span>THOUGHTFUL FINDS</span><i>✳</i><span>EVERYDAY FAVOURITES</span><i>✳</i><span>MADE TO DISCOVER</span><i>✳</i><span>THOUGHTFUL FINDS</span>
        </div>
        <Products search={search} />
      </main>
      <footer className="footer">
        <a className="footer-brand" href="#home">northstar<span>.</span></a>
        <p>Made for curious minds and good finds.</p>
        <span>Product Explorer · React + Vite</span>
      </footer>
    </>
  );
}