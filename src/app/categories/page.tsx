"use client";

import { useState } from "react";
import { courses } from "@/src/data/courses";
import "./categories.css";

const Categories = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);

  const categories = ["All", ...new Set(courses.map((c) => c.category))];

  const isAll = selectedCategory === "All";

  const filteredCourses = isAll
    ? courses.slice(0, visibleCount)
    : courses.filter((c) => c.category === selectedCategory);

  const handleViewMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  const showButton = isAll && visibleCount < courses.length;

  return (
    <div className="categories-page">
      <aside className="categories-sidebar">
        <h2>Categories</h2>

        <div className="category-list">
          {categories.map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(8);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </aside>

      <main className="courses-area">
        <h2 className="title">
          {isAll ? "All Courses" : `${selectedCategory} Courses`}
        </h2>

        <div className="course-list">
          {filteredCourses.map((course) => (
            <div className="course-item" key={course.id}>
              <div className="course-thumb">
                <img src={course.image} alt={course.title} />
                <a href={course.channel} target="_blank" className="play-icon">
                  ▶
                </a>
              </div>

              <div className="course-info">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <a href={`/courses/${course.id}`} className="open-btn">
                  {/* <Link href={`/courses/${course.id}`}> */}
                    View Details
                  {/* </Link> */}
                </a>
              </div>
            </div>
          ))}
        </div>

        {showButton && (
          <div className="view-more-wrapper">
            <button className="view-more-btn" onClick={handleViewMore}>
              View More
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Categories;
