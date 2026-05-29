import Link from "next/link";
import "./about.css";

const AboutPage = () => {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="container">
          <span className="tag">About Us</span>

          <h1>
            Learn, Grow & Build Your <span>Future</span>
          </h1>

          <p>
            We are building a platform where learners can discover structured
            YouTube courses, curated playlists, and skill-based learning paths —
            all in one place.
          </p>
        </div>
      </section>

      <section className="about-story">
        <div className="container story-grid">
          <div className="story-text">
            <h2>Our Mission</h2>
            <p>
              Our goal is to simplify online learning by organizing scattered
              YouTube content into structured, easy-to-follow learning paths. We
              believe education should be accessible, practical, and free for
              everyone.
            </p>

            <div className="highlights">
              <div>🚀 Structured Learning Paths</div>
              <div>🎯 Skill-Based Categories</div>
              <div>📚 Curated Video Playlists</div>
              <div>🌍 Learn Anytime, Anywhere</div>
            </div>
          </div>

          <div className="story-image">
            <img src="about-image-01.jfif" alt="team learning" />
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container stats-grid">
          <div className="stat">
            <h2>20+</h2>
            <p>Courses</p>
          </div>

          <div className="stat">
            <h2>500+</h2>
            <p>Videos Curated</p>
          </div>

          <div className="stat">
            <h2>10K+</h2>
            <p>Learners</p>
          </div>

          <div className="stat">
            <h2>100%</h2>
            <p>Free Content</p>
          </div>
        </div>
      </section>

      <section className="about-gallery">
        <div className="container">
          <h2>Learning Moments</h2>

          <div className="gallery-grid">
            <img src="about-image-02.jfif" />
            <img src="about-image-03.jfif" />
            <img src="about-image-04.jfif" />
            <img src="about-image-05.jfif" />
            <img src="about-image-06.jfif" />
            <img src="about-image-07.jfif" />
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container">
          <h2>Start Your Learning Journey Today</h2>
          <p>
            Join thousands of learners building real skills through curated
            content.
          </p>

          <Link href={"/courses"}>
            <button>Explore Courses</button>
          </Link>
        </div>
      </section>
    </main>
  );
};
export default AboutPage;
