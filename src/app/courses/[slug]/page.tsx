import { courses } from "@/src/data/courses";
import Link from "next/link";
import "./courseDetails.css";

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;

  const course = courses.find((c) => c.id === Number(slug));

  if (!course) {
    return <h2 className="not-found">Course Not Found</h2>;
  }

  return (
    <div className="details-wrapper">
      <div className="details-card animate">
        <div className="image-box">
          <div
            className="blur-bg"
            style={{ backgroundImage: `url(${course.image})` }}
          />

          <img src={course.image} alt={course.title} />
          <a href={course.channel} target="_blank" className="play-button">
            ▶
          </a>
        </div>
        <div className="content-box">
          <span className="badge">{course.category}</span>

          <h1>{course.title}</h1>

          <p className="desc">{course.description}</p>

          <div className="meta">
            <p>
              <b>Level:</b> {course.level}
            </p>
            <p>
              <b>Category:</b> {course.category}
            </p>
          </div>

          <div className="buttons">
            <a href={course.channel} target="_blank">
              <button className="primary-btn">Open Playlist</button>
            </a>

            <Link href="/">
              <button className="secondary-btn">Back</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Page;
