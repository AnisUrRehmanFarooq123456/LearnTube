"use client";

import { useEffect, useState } from "react";
import CourseCard from "@/src/components/CourseCard/CourseCard";
import { courses } from "@/src/data/courses";
import "./courses.css";

export default function CoursesPage() {
  const [visibleCount, setVisibleCount] = useState(12);
  const [newItemsStart, setNewItemsStart] = useState(0);

  const handleViewMore = () => {
    setNewItemsStart(visibleCount);

    setVisibleCount((prev) => {
      if (prev === 12) return 24;
      if (prev === 24) return 30;
      return prev;
    });
  };

  return (
    <div className="section">
      <div className="container">
        <h1 className="section-title">All Courses</h1>

        <div className="grid grid-3">
          {courses.slice(0, visibleCount).map((course, index) => (
            <div
              key={course.id}
              className={index >= newItemsStart ? "card animate-in" : "card"}
            >
              <CourseCard
                id={course.id}
                slug={course.slug}
                title={course.title}
                image={course.image}
                category={course.category}
                level={course.level}
              />
            </div>
          ))}
        </div>

        {visibleCount < Math.min(30, courses.length) && (
          <div className="view-more-wrapper">
            <button className="view-more-btn" onClick={handleViewMore}>
              View More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
