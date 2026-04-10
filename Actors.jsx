import { useNavigate } from "react-router-dom";

const Actors = () => {
  const navigate = useNavigate();

  const fallbackImage =
    "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80";

  const actors = [
    {
      id: 1,
      name: "Aarav Mehta",
      age: 24,
      location: "Mumbai",
      category: "Film Actor",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 2,
      name: "Riya Sharma",
      age: 22,
      location: "Delhi",
      category: "OTT Actress",
      image:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 3,
      name: "Kabir Singh",
      age: 28,
      location: "Pune",
      category: "Theatre Artist",
      image:
        "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 4,
      name: "Ananya Roy",
      age: 25,
      location: "Kolkata",
      category: "Web Series",
      image:
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 5,
      name: "Vihaan Kapoor",
      age: 30,
      location: "Mumbai",
      category: "Commercial Ads",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 6,
      name: "Sneha Iyer",
      age: 26,
      location: "Bangalore",
      category: "Short Films",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 7,
      name: "Rohit Malhotra",
      age: 32,
      location: "Chandigarh",
      category: "Character Actor",
      image:
        "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80",
    },
    {
      id: 8,
      name: "Pooja Verma",
      age: 23,
      location: "Jaipur",
      category: "Music Videos",
      image:
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    },
  ];

  return (
    <>
      <div className="actors-page">
        {/* HERO */}
        <div className="actors-hero">
          <h1>Our Featured Actors</h1>
          <p>Discover professional talent for films, OTT & commercials</p>
        </div>

        {/* GRID */}
        <div className="actors-grid">
          {actors.map((actor) => (
            <div className="actor-card" key={actor.id}>
              <img
                src={actor.image}
                alt={actor.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = fallbackImage;
                }}
              />

              <div className="actor-info">
                <h3>{actor.name}</h3>
                <p>
                  {actor.age} yrs • {actor.location}
                </p>
                <span>{actor.category}</span>

                <button onClick={() => navigate(`/actors/${actor.id}`)}>
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        /* PAGE */
        .actors-page {
          min-height: 100vh;
          padding: 70px 8%;
          background: #ffffff;
          color: #222;
          font-family: "Segoe UI", sans-serif;
        }

        /* HERO */
        .actors-hero {
          text-align: center;
          margin-bottom: 70px;
        }

        .actors-hero h1 {
          font-size: 42px;
          margin-bottom: 10px;
          color: #111;
        }

        .actors-hero p {
          color: #666;
          font-size: 16px;
        }

        /* GRID */
        .actors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 32px;
        }

        /* CARD */
        .actor-card {
          background: #f9f9f9;
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s ease;
          border: 1px solid #eee;
        }

        .actor-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.12);
        }

        .actor-card img {
          width: 100%;
          height: 320px;
          object-fit: cover;
        }

        /* INFO */
        .actor-info {
          padding: 20px;
        }

        .actor-info h3 {
          font-size: 20px;
          margin-bottom: 6px;
          color: #111;
        }

        .actor-info p {
          font-size: 14px;
          color: #666;
        }

        .actor-info span {
          display: inline-block;
          margin-top: 8px;
          font-size: 12px;
          color: #c78a00;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* BUTTON */
        .actor-info button {
          margin-top: 16px;
          padding: 10px 20px;
          background: #ff4d4d;
          border: none;
          border-radius: 25px;
          color: #fff;
          font-size: 14px;
          cursor: pointer;
          transition: background 0.3s ease, box-shadow 0.3s ease;
        }

        .actor-info button:hover {
          background: #ff2f2f;
          box-shadow: 0 6px 16px rgba(255, 77, 77, 0.4);
        }

        @media (max-width: 768px) {
          .actors-hero h1 {
            font-size: 32px;
          }
        }
      `}</style>
    </>
  );
};

export default Actors;
