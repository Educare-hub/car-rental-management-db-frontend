import React, { useEffect, useState } from "react";

const LoginPage: React.FC = () => {
  const images = [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1650&q=80", // red car
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1650&q=80", // Nairobi skyline
    "https://images.unsplash.com/photo-1511910849309-0e3f7101a9d7?auto=format&fit=crop&w=1650&q=80", // highway
    "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1650&q=80", // city lights
  ];

  const [currentImage, setCurrentImage] = useState(0);

  // Switch background every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        height: "100vh",
        width: "100%",
        fontFamily: "'Poppins', sans-serif",
        background: "linear-gradient(135deg, #1f1c2c, #928dab)",
        overflow: "hidden",
      }}
    >
      {/* Left - Login Form */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "30px",
        }}
      >
        <div
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(15px)",
            borderRadius: "20px",
            padding: "50px 40px",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
            width: "100%",
            maxWidth: "400px",
            color: "#fff",
          }}
        >
          <h1
            style={{
              fontSize: "30px",
              fontWeight: 700,
              marginBottom: "35px",
              textAlign: "center",
              color: "#fff",
              letterSpacing: "0.5px",
            }}
          >
            🚗 Car Rental Kenya
            <br />
            <span
              style={{
                fontWeight: 500,
                fontSize: "20px",
                color: "#ddd",
              }}
            >
              Admin Login
            </span>
          </h1>

          <form>
            <div style={{ marginBottom: "25px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "15px",
                  color: "#e0e0e0",
                }}
              >
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  outline: "none",
                  fontSize: "15px",
                }}
              />
            </div>

            <div style={{ marginBottom: "35px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontSize: "15px",
                  color: "#e0e0e0",
                }}
              >
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  borderRadius: "10px",
                  border: "none",
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                  outline: "none",
                  fontSize: "15px",
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "14px 0",
                background: "linear-gradient(90deg, #ff9966, #ff5e62)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: 600,
                fontSize: "16px",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseOver={(e) => {
                (e.target as HTMLButtonElement).style.transform = "scale(1.05)";
                (e.target as HTMLButtonElement).style.boxShadow =
                  "0 6px 20px rgba(255,94,98,0.5)";
              }}
              onMouseOut={(e) => {
                (e.target as HTMLButtonElement).style.transform = "scale(1)";
                (e.target as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              Login
            </button>
          </form>
        </div>
      </div>

      {/* Right - Background Image with Fade */}
      <div
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          display: "block",
        }}
      >
        {images.map((img, index) => (
          <div
            key={index}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              opacity: currentImage === index ? 1 : 0,
              transition: "opacity 1.5s ease-in-out",
            }}
          ></div>
        ))}
      </div>

      {/* Responsive Design for Mobile */}
      <style>
        {`
          @media (max-width: 900px) {
            div[style*="flex-direction: row"] {
              flex-direction: column;
              justify-content: center;
              align-items: center;
              padding: 20px;
            }
            div[style*="position: relative"] {
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
};

export default LoginPage;
