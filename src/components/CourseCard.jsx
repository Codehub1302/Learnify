function CourseCard({
  course,
  onViewCourse,
  onEnroll,
  enrolled,
}) {
  return (
    <article className="course-card">
      {/* Course Icon */}
      <div className="course-card-icon">
        {course.icon}
      </div>

      {/* Category */}
      <span className="course-category">
        {course.category}
      </span>

      {/* Title */}
      <h3>{course.title}</h3>

      {/* Description */}
      <p>{course.description}</p>

      {/* Course Information */}
      <div className="course-card-meta">
        <span>📊 {course.level}</span>
        <span>📚 {course.lessons} Lessons</span>
        <span>⏱️ {course.duration}</span>
      </div>

      {/* Buttons */}
      <div className="course-card-actions">
        <button
          className="secondary-btn"
          onClick={() => onViewCourse(course)}
        >
          View Course
        </button>

        <button
          className="primary-btn"
          onClick={() => onEnroll(course)}
          disabled={enrolled}
        >
          {enrolled ? "Enrolled" : "Enroll Now"}
        </button>
      </div>
    </article>
  );
}

export default CourseCard;