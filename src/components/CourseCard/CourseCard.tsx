import Link from "next/link";
import "./CourseCard.css";

type CourseCardProps = {
  id: number;
  slug: string;
  title: string;
  image: string;
  category: string;
  level: string;
};

export default function CourseCard({
  id,
  slug,
  title,
  image,
  category,
  level,
}: CourseCardProps) {
  return (
    <div className="course-card">

      <div className="course-image-wrapper">
        <img src={image} alt={title} className="course-image" />

        <div
          className="course-image-blur"
          style={{ backgroundImage: `url(${image})` }}
        />
      </div>

      <div className="course-content">
        <span className="category">{category}</span>
        <h3>{title}</h3>
        <p>{level}</p>

        <Link href={`/courses/${id}`}>
          <button>View Details</button>
        </Link>
      </div>

    </div>
  );
}