import { useNavigate } from "react-router-dom";

const Blogs = () => {
  const navigate = useNavigate();

  const fallbackImage =
    "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=900&q=80";

 const blogs = [
  {
    id: 1,
    title: "How Casting Directors Select Talent",
    category: "Casting",
    description:
      "Learn what casting directors actually look for during auditions and callbacks.",
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "How to Crack Your First Audition",
    category: "Acting",
    description:
      "Practical audition tips to boost confidence and book your first role.",
    image:
      "https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Modeling Portfolio Tips for Beginners",
    category: "Modeling",
    description:
      "Build a professional portfolio that casting directors notice instantly.",
    image:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Avoid Fake Casting Calls",
    category: "Career Tips",
    description:
      "Protect yourself from frauds and identify real casting opportunities.",
    image:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Photoshoot Tips for Actors & Models",
    category: "Photoshoot",
    description:
      "Posing, expressions, and styling tips for professional shoots.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Confidence Building Before Auditions",
    category: "Mindset",
    description:
      "Mental preparation techniques to stay calm and confident.",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    title: "How to Prepare for a Callback",
    category: "Auditions",
    description:
      "What to expect after your first audition and how to prepare for callbacks.",
    image:
      "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    title: "Beginner’s Guide to Film Industry",
    category: "Film Industry",
    description:
      "Everything you need to know before entering films, OTT, and ads.",
    image:
      "https://images.unsplash.com/photo-1522120692537-4ec3c0f9f8c5?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    title: "Self-Tape Audition Tips",
    category: "Auditions",
    description:
      "Lighting, framing, sound, and performance tips for self-tape auditions.",
    image:
      "https://images.unsplash.com/photo-1515165562835-c3b8c9f8c07d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    title: "How Actors Can Build a Strong Online Presence",
    category: "Branding",
    description:
      "Use social media and portfolios to get noticed by casting directors.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 11,
    title: "Confidence Building Before Auditions",
    category: "Mindset",
    description:
      "Mental preparation techniques to stay calm and confident.",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    title: "How to Prepare for a Callback",
    category: "Auditions",
    description:
      "What to expect after your first audition and how to prepare for callbacks.",
    image:
      "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=900&q=80",
  },
];

  return (
    <>
      <div className="blogs-page">
        {/* HERO */}
        <div className="blogs-hero">
          <h1>Casting Blogs & Insights</h1>
          <p>Guides, tips & knowledge for actors, models and creators</p>
        </div>

        {/* GRID */}
        <div className="blogs-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <img
                src={blog.image}
                alt={blog.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = fallbackImage;
                }}
              />

              <div className="blog-info">
                <span>{blog.category}</span>
                <h3>{blog.title}</h3>
                <p>{blog.description}</p>

                <button onClick={() => navigate(`/blogs/${blog.id}`)}>
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        /* PAGE */
        .blogs-page {
          min-height: 100vh;
          padding: 70px 8%;
          background: #ffffff;
          color: #222;
          font-family: "Segoe UI", sans-serif;
        }

        /* HERO */
        .blogs-hero {
          text-align: center;
          margin-bottom: 70px;
        }

        .blogs-hero h1 {
          font-size: 42px;
          margin-bottom: 10px;
          color: #111;
        }

        .blogs-hero p {
          color: #666;
          font-size: 16px;
        }

        /* GRID */
        .blogs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 32px;
        }

        /* CARD */
        .blog-card {
          background: #f9f9f9;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #eee;
          transition: all 0.3s ease;
        }

        .blog-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.12);
        }

        .blog-card img {
          width: 100%;
          height: 220px;
          object-fit: cover;
        }

        /* INFO */
        .blog-info {
          padding: 22px;
        }

        .blog-info span {
          font-size: 12px;
          color: #c78a00;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .blog-info h3 {
          font-size: 20px;
          margin: 10px 0;
          color: #111;
        }

        .blog-info p {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
        }

        /* BUTTON */
        .blog-info button {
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

        .blog-info button:hover {
          background: #ff2f2f;
          box-shadow: 0 6px 16px rgba(255, 77, 77, 0.4);
        }

        @media (max-width: 768px) {
          .blogs-hero h1 {
            font-size: 32px;
          }
        }
      `}</style>
    </>
  );
};

export default Blogs;
