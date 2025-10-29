import React from "react";

function HeroSection() {
  return (
    <section
      className="bg-dark text-light text-center py-5"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="container d-flex flex-column justify-content-center align-items-center"
        style={{ minHeight: "70vh", backdropFilter: "brightness(0.7)" }}
      >
        <h1 className="display-3 fw-bold text-uppercase">Elevate Your Style</h1>
        <p className="lead mt-3">
          Discover the latest trends in men’s fashion at <strong>NEE MEN</strong>.
        </p>
        <a href="/shop" className="btn btn-warning btn-lg mt-4">
          Shop Now
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
