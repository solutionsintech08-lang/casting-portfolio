import React from "react";

function Home() {
  return (
    <>

      {/* ================= HERO ================= */}
     <section
  className="d-flex align-items-center text-center text-white"
  style={{
    height: "100vh",
    background:
      "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0Js1dYeGdF-kz7-DIpjwcUp77-SlG93IbzQ&s') center/cover no-repeat",
  }}
>
  <div className="container">
    <h1 className="display-4 fw-bold">
      Discover. Connect. Get Cast.
    </h1>
    <p className="lead">
      India’s Premium Platform for Actors, Models & Casting Directors.
    </p>
    <button className="btn btn-danger btn-lg mt-3">
      Explore Talents
    </button>
  </div>
</section>

{/* ================= MODEL OF THE MONTH ================= */}
<section className="py-5 bg-white">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Model of the Month
    </h2>

    <div
      id="modelMonthCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Kavya Rana
              </h3>
              <p className="text-muted">
                Fashion Model • Mumbai
              </p>
              <p>
                Kavya’s runway performances and editorial shoots
                made her stand out this month. She is known for
                versatility and professionalism.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Aditi Verma
              </h3>
              <p className="text-muted">
                Runway Model • Delhi
              </p>
              <p>
                Aditi impressed top casting directors this month
                with her confident stage presence and stunning
                fashion campaigns.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Simran Kaur
              </h3>
              <p className="text-muted">
                Editorial Model • Chandigarh
              </p>
              <p>
                Featured for her bold editorial shoots and
                creative collaborations across fashion brands.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Carousel Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#modelMonthCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon bg-danger rounded-circle p-3"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#modelMonthCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon bg-danger rounded-circle p-3"></span>
      </button>

    </div>
  </div>
</section>
{/* ================= ACTOR OF THE MONTH ================= */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Actor of the Month
    </h2>

    <div
      id="actorMonthCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Rohit Mehta
              </h3>
              <p className="text-muted">
                Film & Web Series Actor • Mumbai
              </p>
              <p>
                Rohit impressed casting directors with his powerful
                performance in multiple OTT web series auditions.
                His dedication and screen presence made him stand out.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Arjun Kapoor
              </h3>
              <p className="text-muted">
                Theatre & Commercial Actor • Delhi
              </p>
              <p>
                Arjun delivered outstanding performances in theatre
                and recently featured in high-profile commercial ads.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Vikram Singh
              </h3>
              <p className="text-muted">
                Action & Drama Actor • Hyderabad
              </p>
              <p>
                Known for intense screen presence and strong dialogue
                delivery, Vikram secured major roles this month.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#actorMonthCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon bg-danger rounded-circle p-3"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#actorMonthCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon bg-danger rounded-circle p-3"></span>
      </button>

    </div>
  </div>
</section>

{/* ================= ACTRESS OF THE MONTH ================= */}
<section className="py-5 bg-white">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Actress of the Month
    </h2>

    <div
      id="actressMonthCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Priya Sharma
              </h3>
              <p className="text-muted">
                Film & OTT Actress • Mumbai
              </p>
              <p>
                Priya captivated audiences this month with her strong
                emotional performances and impressive audition presence.
                She is one of the fastest rising talents in the industry.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Aisha Khan
              </h3>
              <p className="text-muted">
                Commercial & Web Actress • Delhi
              </p>
              <p>
                Aisha secured multiple brand endorsements and delivered
                remarkable performances in commercial campaigns this month.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "400px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Rhea Kapoor
              </h3>
              <p className="text-muted">
                Theatre & Drama Actress • Pune
              </p>
              <p>
                Rhea impressed critics with her theatre performances
                and strong character portrayals across multiple projects.
              </p>
              <button className="btn btn-danger me-3">
                View Profile
              </button>
              <button className="btn btn-outline-danger">
                Contact / Hire
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#actressMonthCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon bg-danger rounded-circle p-3"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#actressMonthCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon bg-danger rounded-circle p-3"></span>
      </button>

    </div>
  </div>
</section>

{/* ================= BOLLYWOOD CELEBRITIES ================= */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Bollywood Celebrities
    </h2>

    <div id="bollywoodCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">

        <div className="carousel-item active">
          <div className="row g-4">

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2"
                  style={{ height: "350px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Deepika Padukone</h5>
                  <p className="text-muted">Film Actress</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                  style={{ height: "350px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Ranveer Singh</h5>
                  <p className="text-muted">Film Actor</p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb"
                  style={{ height: "350px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Alia Bhatt</h5>
                  <p className="text-muted">Actress</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  </div>
</section>

{/* ================= HOLLYWOOD CELEBRITIES ================= */}
<section className="py-5 bg-white">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Hollywood Celebrities
    </h2>

    <div className="row g-4">

      <div className="col-md-4">
        <div className="card border-0 shadow text-center">
          <img
            src="https://images.unsplash.com/photo-1544723795-3fb6469f5b39"
            style={{ height: "350px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h5 className="fw-bold">Scarlett Johansson</h5>
            <p className="text-muted">Actress</p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow text-center">
          <img
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7"
            style={{ height: "350px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h5 className="fw-bold">Leonardo DiCaprio</h5>
            <p className="text-muted">Actor</p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow text-center">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
            style={{ height: "350px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h5 className="fw-bold">Emma Watson</h5>
            <p className="text-muted">Actress</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

{/* ================= SPORTS CELEBRITIES ================= */}
<section className="py-5 bg-light">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Sports Celebrities
    </h2>

    <div className="row g-4">

      <div className="col-md-4">
        <div className="card border-0 shadow text-center">
          <img
            src="https://images.unsplash.com/photo-1521412644187-c49fa049e84d"
            style={{ height: "350px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h5 className="fw-bold">Virat Kohli</h5>
            <p className="text-muted">Cricketer</p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow text-center">
          <img
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b"
            style={{ height: "350px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h5 className="fw-bold">Cristiano Ronaldo</h5>
            <p className="text-muted">Footballer</p>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow text-center">
          <img
            src="https://images.unsplash.com/photo-1517466787929-bc90951d0974"
            style={{ height: "350px", objectFit: "cover" }}
          />
          <div className="card-body">
            <h5 className="fw-bold">Serena Williams</h5>
            <p className="text-muted">Tennis Player</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

{/* ================= ACADEMIC AWARDS ================= */}
<section className="py-5 bg-white">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Academic Excellence Awards
    </h2>

    <div
      id="academicAwardsCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="row g-4">

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Best Acting Scholar</h5>
                  <p className="text-muted">
                    Awarded for excellence in theatre & performance studies.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Top Modeling Graduate</h5>
                  <p className="text-muted">
                    Recognized for outstanding portfolio & ramp walk skills.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Film Direction Excellence</h5>
                  <p className="text-muted">
                    Honoring innovation in cinematic storytelling.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="row g-4">

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Creative Arts Award</h5>
                  <p className="text-muted">
                    Recognizing exceptional creativity in visual arts.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.pexels.com/photos/3769981/pexels-photo-3769981.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Best Screen Performance</h5>
                  <p className="text-muted">
                    Honoring excellence in camera performance.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow text-center">
                <img
                  src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Outstanding Achievement Medal</h5>
                  <p className="text-muted">
                    Awarded for overall academic and artistic excellence.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#academicAwardsCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon bg-danger rounded-circle p-3"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#academicAwardsCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon bg-danger rounded-circle p-3"></span>
      </button>

    </div>
  </div>
</section>

{/* ================= TOP PERFORMANCE OF THE MONTH ================= */}
<section className="py-5 bg-dark text-white">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Top Performance of the Month
    </h2>

    <div
      id="monthlyPerformanceCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "420px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Best Emotional Performance
              </h3>
              <p className="text-muted">
                Performed by: Priya Sharma
              </p>
              <p>
                A breathtaking emotional scene that captured raw depth,
                vulnerability, and powerful screen presence. This
                performance stood out among hundreds of auditions
                this month.
              </p>
              <button className="btn btn-danger me-3">
                Watch Performance
              </button>
              <button className="btn btn-outline-light">
                View Artist Profile
              </button>
            </div>

          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="row align-items-center">

            <div className="col-md-6">
              <img
                src="https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg"
                className="d-block w-100 rounded shadow"
                style={{ height: "420px", objectFit: "cover" }}
              />
            </div>

            <div className="col-md-6">
              <h3 className="fw-bold text-danger">
                Breakthrough Web Series Role
              </h3>
              <p className="text-muted">
                Performed by: Rohit Mehta
              </p>
              <p>
                Recognized for a powerful OTT performance that impressed
                directors and producers. Strong character portrayal and
                confident screen control made this performance unforgettable.
              </p>
              <button className="btn btn-danger me-3">
                Watch Performance
              </button>
              <button className="btn btn-outline-light">
                View Artist Profile
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#monthlyPerformanceCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon bg-danger rounded-circle p-3"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#monthlyPerformanceCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon bg-danger rounded-circle p-3"></span>
      </button>

    </div>
  </div>
</section>
      {/* ================= FEATURED TALENTS ================= */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold text-danger mb-5">
            Featured Talents
          </h2>

          <div className="row g-4">
            {[
              "https://images.pexels.com/photos/2901209/pexels-photo-2901209.jpeg",
              "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
              "https://images.pexels.com/photos/1839904/pexels-photo-1839904.jpeg",
              "https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg",
            ].map((img, i) => (
              <div className="col-md-3" key={i}>
                <div className="card border-0 shadow">
                  <img
                    src={img}
                    className="card-img-top"
                    style={{ height: "280px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h6 className="fw-bold">Talent Name</h6>
                    <p className="text-muted">Actor / Model</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COURSES ================= */}
      <section className="py-5 text-center bg-white">
        <div className="container">
          <h2 className="fw-bold text-danger mb-5">
            Professional Courses
          </h2>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="card shadow border-0">
                <img
                  src="https://images.pexels.com/photos/3771830/pexels-photo-3771830.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Acting Masterclass</h5>
                  <p>Learn camera presence & performance skills.</p>
                  <button className="btn btn-danger">Enroll Now</button>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card shadow border-0">
                <img
                  src="https://images.pexels.com/photos/3771112/pexels-photo-3771112.jpeg"
                  style={{ height: "300px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold">Modeling Workshop</h5>
                  <p>Ramp walk, posing & portfolio building.</p>
                  <button className="btn btn-danger">Join Now</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ADS CAROUSEL ================= */}
      <section className="py-5 bg-dark text-center text-white">
        <div className="container">
          <h2 className="fw-bold text-danger mb-4">
            Sponsored Promotions
          </h2>

          <div
            id="adCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">

              <div className="carousel-item active">
                <img
                  src="https://images.pexels.com/photos/2759774/pexels-photo-2759774.jpeg"
                  className="d-block w-100"
                  style={{ height: "350px", objectFit: "cover" }}
                />
              </div>

              <div className="carousel-item">
                <img
                  src="https://images.pexels.com/photos/887827/pexels-photo-887827.jpeg"
                  className="d-block w-100"
                  style={{ height: "350px", objectFit: "cover" }}
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ================= EVENTS ================= */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold text-danger mb-5">
            Upcoming Events
          </h2>

          <div className="row g-4">
            {[
              "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
              "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg",
              "https://images.pexels.com/photos/1805421/pexels-photo-1805421.jpeg",
            ].map((img, i) => (
              <div className="col-md-4" key={i}>
                <div className="card border-0 shadow">
                  <img
                    src={img}
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h6 className="fw-bold">Event Title</h6>
                    <button className="btn btn-danger btn-sm">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BLOG SECTION ================= */}
<section className="py-5 bg-white">
  <div className="container">
    <h2 className="fw-bold text-danger text-center mb-5">
      Latest From Our Blog
    </h2>

    <div className="row g-4">

      {/* Blog 1 */}
      <div className="col-md-4">
        <div className="card border-0 shadow blog-card">
          <img
            src="https://images.pexels.com/photos/3771830/pexels-photo-3771830.jpeg"
            className="card-img-top"
            style={{ height: "250px", objectFit: "cover" }}
          />
          <div className="card-body">
            <small className="text-muted">Acting Tips</small>
            <h5 className="fw-bold mt-2">
              5 Tips to Crack Your First Audition
            </h5>
            <p>
              Learn how to prepare confidently and impress casting directors.
            </p>
            <button className="btn btn-outline-danger btn-sm">
              Read More
            </button>
          </div>
        </div>
      </div>

      {/* Blog 2 */}
      <div className="col-md-4">
        <div className="card border-0 shadow blog-card">
          <img
            src="https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg"
            className="card-img-top"
            style={{ height: "250px", objectFit: "cover" }}
          />
          <div className="card-body">
            <small className="text-muted">Modeling Career</small>
            <h5 className="fw-bold mt-2">
              How to Build a Strong Modeling Portfolio
            </h5>
            <p>
              Essential portfolio tips every aspiring model should know.
            </p>
            <button className="btn btn-outline-danger btn-sm">
              Read More
            </button>
          </div>
        </div>
      </div>

      {/* Blog 3 */}
      <div className="col-md-4">
        <div className="card border-0 shadow blog-card">
          <img
            src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg"
            className="card-img-top"
            style={{ height: "250px", objectFit: "cover" }}
          />
          <div className="card-body">
            <small className="text-muted">Industry News</small>
            <h5 className="fw-bold mt-2">
              Upcoming OTT Casting Trends 2026
            </h5>
            <p>
              Discover what casting directors are looking for this year.
            </p>
            <button className="btn btn-outline-danger btn-sm">
              Read More
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ================= TESTIMONIALS ================= */}
<section className="py-5 bg-light text-center">
  <div className="container">
    <h2 className="fw-bold text-danger mb-5">
      What Our Talents Say
    </h2>

    <div
      id="testimonialCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            className="rounded-circle mb-3"
            width="100"
          />
          <p className="lead">
            “Thanks to this platform, I connected with casting directors
            for multiple web series auditions.”
          </p>
          <h5 className="text-danger fw-bold">
            Rohit Mehta
          </h5>
          <p>Actor</p>
        </div>

        <div className="carousel-item">
          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            className="rounded-circle mb-3"
            width="100"
          />
          <p className="lead">
            “I got my first commercial project through this website.
            Highly professional!”
          </p>
          <h5 className="text-danger fw-bold">
            Priya Sharma
          </h5>
          <p>Commercial Model</p>
        </div>

      </div>
    </div>
  </div>
</section>

      {/* ================= GOODIES STORE ================= */}
      <section className="py-5 bg-white text-center">
        <div className="container">
          <h2 className="fw-bold text-danger mb-5">
            Buy Official Merchandise
          </h2>

          <div className="row g-4">
            {[
              "https://images.pexels.com/photos/4273645/pexels-photo-4273645.jpeg",
              "https://images.pexels.com/photos/844923/pexels-photo-844923.jpeg",
              "https://images.pexels.com/photos/266958/pexels-photo-266958.jpeg",
            ].map((img, i) => (
              <div className="col-md-4" key={i}>
                <div className="card border-0 shadow">
                  <img
                    src={img}
                    style={{ height: "250px", objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h6 className="fw-bold">Product Name</h6>
                    <button className="btn btn-danger btn-sm">
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

export default Home;