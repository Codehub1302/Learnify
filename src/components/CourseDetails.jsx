function CourseDetails({
  course,
  progress,
  onBack,
  onEnroll,
  onStartLearning,
  enrolled,
}) {
  if (!course) return null;

  return (
    <main className="course-details-page">
      <div className="course-details-container">

        <button className="back-btn" onClick={onBack}>
          ← Back to Courses
        </button>

        <section className="course-details-hero">

          <div className="course-details-content">

            <span className="course-category">
              {course.category}
            </span>

            <h1>{course.title}</h1>

            <p>{course.description}</p>

            <div className="course-meta">
              <span>📊 {course.level}</span>
              <span>📚 {course.lessons} Lessons</span>
              <span>⏱️ {course.duration}</span>
            </div>

            {enrolled && (
              <div className="course-progress-box">
                <div className="progress-header">
                  <span>Your Progress</span>
                  <strong>{progress}%</strong>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="course-detail-actions">

              {enrolled ? (
                <button
                  className="primary-btn"
                  onClick={() => onStartLearning(course)}
                >
                  {progress === 100
                    ? "Review Course"
                    : "Continue Learning"}
                </button>
              ) : (
                <button
                  className="primary-btn"
                  onClick={() => onEnroll(course)}
                >
                  Enroll Now
                </button>
              )}

              <button
                className="secondary-btn"
                onClick={onBack}
              >
                View Other Courses
              </button>

            </div>

          </div>

          <div className="course-details-visual">
            <div className="course-icon-large">
              {course.icon}
            </div>

            <span>{course.title}</span>
          </div>

        </section>

        <section className="course-content-section">

          <h2>Course Content</h2>

          <div className="course-lessons-list">

            {course.lessonList?.map((lesson, index) => (
              <div
                className="course-lesson-row"
                key={index}
              >
                <div className="lesson-circle">
                  {index + 1}
                </div>

                <div>
                  <h3>{lesson}</h3>
                  <p>
                    Lesson {index + 1} • Learn step by step
                  </p>
                </div>

                {enrolled && progress === 100 && (
                  <div className="lesson-check">
                    ✓
                  </div>
                )}
              </div>
            ))}

          </div>

        </section>

      </div>
    </main>
  );
}

export default CourseDetails;