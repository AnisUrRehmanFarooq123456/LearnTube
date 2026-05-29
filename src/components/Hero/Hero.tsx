import "./Hero.css";
import { courses } from "@/src/data/courses";
import Link from "next/link";

const course = courses.slice(0, 6);

const Hero = () => {
  return (
    <main>
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-left">
            <span className="tag">#1 YouTube Course Platform</span>

            <h1>
              Build Your <span>Future</span>,
              <br />
              <span>Choose</span> Your Course
            </h1>

            <p>
              Discover structured YouTube playlists and curated courses to help
              you learn modern skills step by step.
            </p>

            <div className="hero-buttons">
              <Link href={"/courses"}>
                <button className="dark-btn">Explore More</button>
              </Link>
              <Link href={"/payment"}>
                <button className="light-btn">Join Us</button>
              </Link>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-box">
              <img src="/Main Image.png" alt="students" />
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-grid">
          <div className="stat-card"><h2>6+</h2><p>Learning Categories</p></div>
          <div className="stat-card"><h2>10+</h2><p>Expert Playlists</p></div>
          <div className="stat-card"><h2>500+</h2><p>Learning Videos</p></div>
          <div className="stat-card"><h2>500+</h2><p>Active Community</p></div>
        </div>
      </section>

      <section className="about-section">
        <div className="container about-container">
          <div className="about-images">
            <img className="img img1" src="home-image-01.png" alt="" />
            <img className="img img2" src="home-image-02.png" alt="" />
            <img className="img img3" src="home-image-04.png" alt="" />
            <img className="img img4" src="home-image-03.png" alt="" />
          </div>

          <div className="about-content">
            <span>ABOUT US</span>
            <h2>Let's Bring a <span>CHANGE</span> Together!!</h2>
            <p>
              LearnTube helps students discover organized playlists and structured learning paths.
            </p>

            <div className="feature">500+ Students Connected</div>
            <div className="feature">50+ Career Events</div>
            <div className="feature">98% Success Rate</div>

            <Link href={"/courses"}>
              <button className="dark-btn">Explore More</button>
            </Link>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="courses-section">
        <div className="container">
          <h2 className="section-title">
            Our Course List Is Arranged With Those Skills
          </h2>

          <div className="courses-grid">
            {course.map((course, index) => (
              <div className="course-card" key={index}>
                
                <div className="course-image-wrapper">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="course-image"
                  />
                  <div
                    className="course-image-blur"
                    style={{ backgroundImage: `url(${course.image})` }}
                  ></div>
                </div>

                <div className="course-content">
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>

                  <Link href={`/courses/${course.id}`}>
                    <button>View Details</button>
                  </Link>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
export default Hero