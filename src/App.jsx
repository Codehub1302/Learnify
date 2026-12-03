import { useState } from "react";
import "./App.css";
import CourseCard from "./components/CourseCard";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const [selectedCourse, setSelectedCourse] = useState(null);

  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [registeredUser, setRegisteredUser] = useState(null);
  const [authError, setAuthError] = useState("");

  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [progress, setProgress] = useState({});

  const [showEnrollConfirm, setShowEnrollConfirm] = useState(false);
  const [courseToEnroll, setCourseToEnroll] = useState(null);

  const [learningCourse, setLearningCourse] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(0);

  const [showDashboard, setShowDashboard] = useState(false);

  const [quizCourse, setQuizCourse] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const courses = [
    {
      id: 1,
      title: "JavaScript Fundamentals",
      category: "Development",
      level: "Beginner",
      lessons: 5,
      duration: "6 Hours",
      icon: "🟨",
      description:
        "Learn JavaScript fundamentals and build a strong foundation for modern web development.",
      lessonList: [
        "Introduction to JavaScript",
        "Variables and Data Types",
        "Functions and Arrays",
        "DOM Manipulation",
        "Events and Modern JavaScript",
      ],
      quiz: [
        {
          question: "Which keyword is used to declare a variable in JavaScript?",
          options: ["var", "define", "variable", "letvar"],
          answer: "var",
        },
        {
          question: "Which method is used to print something in the console?",
          options: ["console.log()", "print()", "write()", "log.console()"],
          answer: "console.log()",
        },
        {
          question: "Which symbol is used for strict equality?",
          options: ["==", "=", "===", "!="],
          answer: "===",
        },
        {
          question: "Which one is an array?",
          options: ["{}", "[]", "()", "<>"],
          answer: "[]",
        },
        {
          question: "Which language is JavaScript primarily used with?",
          options: ["HTML", "CSS", "Web", "All of these"],
          answer: "All of these",
        },
      ],
    },

    {
      id: 2,
      title: "React.js Development",
      category: "Development",
      level: "Intermediate",
      lessons: 5,
      duration: "8 Hours",
      icon: "⚛️",
      description:
        "Build modern and interactive user interfaces using React.js and reusable components.",
      lessonList: [
        "Introduction to React",
        "Components and JSX",
        "Props and State",
        "Events and Forms",
        "React Hooks",
      ],
      quiz: [
        {
          question: "What is React?",
          options: [
            "A database",
            "A JavaScript library",
            "A programming language",
            "An operating system",
          ],
          answer: "A JavaScript library",
        },
        {
          question: "Which syntax is commonly used in React?",
          options: ["JSX", "PHP", "SQL", "XML only"],
          answer: "JSX",
        },
        {
          question: "Which hook is used to manage state?",
          options: ["useState", "usePage", "useData", "useComponent"],
          answer: "useState",
        },
        {
          question: "Props are mainly used to?",
          options: [
            "Pass data",
            "Create databases",
            "Style CSS",
            "Install packages",
          ],
          answer: "Pass data",
        },
        {
          question: "React applications are built using?",
          options: [
            "Reusable components",
            "Only HTML",
            "Only CSS",
            "Only SQL",
          ],
          answer: "Reusable components",
        },
      ],
    },

    {
      id: 3,
      title: "UI/UX Design Basics",
      category: "Design",
      level: "Beginner",
      lessons: 5,
      duration: "5 Hours",
      icon: "🎨",
      description:
        "Understand UI/UX fundamentals and learn how to design clean and user-friendly interfaces.",
      lessonList: [
        "Introduction to UI/UX",
        "Design Principles",
        "Color and Typography",
        "Wireframes",
        "User Experience Basics",
      ],
      quiz: [
        {
          question: "What does UI stand for?",
          options: [
            "User Interface",
            "User Internet",
            "Universal Interface",
            "User Information",
          ],
          answer: "User Interface",
        },
        {
          question: "What does UX stand for?",
          options: [
            "User Experience",
            "User Extension",
            "Universal Experience",
            "User Example",
          ],
          answer: "User Experience",
        },
        {
          question: "Which is important in UI design?",
          options: ["Typography", "Colors", "Spacing", "All of these"],
          answer: "All of these",
        },
        {
          question: "A wireframe is mainly used for?",
          options: [
            "Planning layout",
            "Writing backend code",
            "Creating database",
            "Hosting website",
          ],
          answer: "Planning layout",
        },
        {
          question: "Good UX focuses on?",
          options: [
            "User needs",
            "Only animations",
            "Only colors",
            "Only code",
          ],
          answer: "User needs",
        },
      ],
    },
  ];

  /* =========================
     NAVIGATION
  ========================= */

  const scrollToSection = (id) => {
    setSelectedCourse(null);
    setLearningCourse(null);
    setQuizCourse(null);
    setShowDashboard(false);

    setTimeout(() => {
      const section = document.getElementById(id);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 50);
  };

  /* =========================
     AUTH
  ========================= */

  const openLogin = () => {
    setAuthMode("login");
    setAuthError("");
    setShowAuth(true);
  };

  const openRegister = () => {
    setAuthMode("register");
    setAuthError("");
    setShowAuth(true);
  };

  const handleAuth = (e) => {
    e.preventDefault();
    setAuthError("");

    const form = e.target;
    const name = form.elements.name?.value.trim() || "";
    const email = form.elements.email?.value.trim().toLowerCase() || "";
    const password = form.elements.password?.value || "";
    const confirmPassword = form.elements.confirmPassword?.value || "";

    if (authMode === "register") {
      if (!name) {
        setAuthError("Please enter your full name.");
        return;
      }

      if (password.length < 6) {
        setAuthError("Password must be at least 6 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setAuthError("Passwords do not match.");
        return;
      }

      if (registeredUser?.email === email) {
        setAuthError("An account with this email already exists.");
        return;
      }

      const newUser = { name, email, password };
      setRegisteredUser(newUser);
      setUserName(name);
      setIsLoggedIn(true);
      setShowAuth(false);
      return;
    }

    if (!registeredUser) {
      setAuthError("No account found. Please register first.");
      return;
    }

    if (email !== registeredUser.email || password !== registeredUser.password) {
      setAuthError("Invalid email or password.");
      return;
    }

    setUserName(registeredUser.name);
    setIsLoggedIn(true);
    setShowAuth(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setShowDashboard(false);
    setSelectedCourse(null);
    setLearningCourse(null);
    setQuizCourse(null);
  };

  /* =========================
     DASHBOARD
  ========================= */

  const openDashboard = () => {
    if (!isLoggedIn) {
      openLogin();
      return;
    }

    setSelectedCourse(null);
    setLearningCourse(null);
    setQuizCourse(null);
    setShowDashboard(true);
  };

  /* =========================
     COURSE
  ========================= */

  const handleViewCourse = (course) => {
    setShowDashboard(false);
    setLearningCourse(null);
    setQuizCourse(null);
    setSelectedCourse(course);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleEnroll = (course) => {
    if (!isLoggedIn) {
      openLogin();
      return;
    }

    if (enrolledCourses.includes(course.id)) {
      startLearning(course);
      return;
    }

    setCourseToEnroll(course);
    setShowEnrollConfirm(true);
  };

  const confirmEnrollment = () => {
    if (!courseToEnroll) return;

    setEnrolledCourses((prev) => {
      if (prev.includes(courseToEnroll.id)) {
        return prev;
      }

      return [...prev, courseToEnroll.id];
    });

    setProgress((prev) => ({
      ...prev,
      [courseToEnroll.id]: 0,
    }));

    setShowEnrollConfirm(false);

    setSelectedCourse(courseToEnroll);
    setCourseToEnroll(null);
  };

  const cancelEnrollment = () => {
    setShowEnrollConfirm(false);
    setCourseToEnroll(null);
  };

  /* =========================
     LEARNING
  ========================= */

  const startLearning = (course) => {
    if (!isLoggedIn) {
      openLogin();
      return;
    }

    setSelectedCourse(null);
    setShowDashboard(false);
    setQuizCourse(null);
    setLearningCourse(course);
    setCurrentLesson(0);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const completeLesson = () => {
    if (!learningCourse) return;

    const totalLessons = learningCourse.lessonList.length;

    const newProgress = Math.min(
      Math.round(((currentLesson + 1) / totalLessons) * 80),
      80
    );

    setProgress((prev) => ({
      ...prev,
      [learningCourse.id]: Math.max(
        prev[learningCourse.id] || 0,
        newProgress
      ),
    }));

    if (currentLesson < totalLessons - 1) {
      setCurrentLesson((prev) => prev + 1);
    }
  };

  /* =========================
     QUIZ
  ========================= */

  const startQuiz = (course) => {
    setLearningCourse(null);
    setSelectedCourse(null);

    setQuizCourse(course);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setQuizScore(0);
    setQuizFinished(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;

    const question = quizCourse.quiz[currentQuestion];

    const isCorrect = selectedAnswer === question.answer;

    const newScore = isCorrect ? quizScore + 1 : quizScore;

    setQuizScore(newScore);

    if (currentQuestion < quizCourse.quiz.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setQuizFinished(true);

      const percentage = Math.round(
        (newScore / quizCourse.quiz.length) * 100
      );

      if (percentage >= 60) {
        setProgress((prev) => ({
          ...prev,
          [quizCourse.id]: 100,
        }));
      }
    }
  };

  /* =========================
     DASHBOARD DATA
  ========================= */

  const dashboardCourses = courses.filter((course) =>
    enrolledCourses.includes(course.id)
  );

  const completedCourses = dashboardCourses.filter(
    (course) => (progress[course.id] || 0) >= 100
  );

  const overallProgress =
    dashboardCourses.length > 0
      ? Math.round(
          dashboardCourses.reduce(
            (total, course) => total + (progress[course.id] || 0),
            0
          ) / dashboardCourses.length
        )
      : 0;

  const continueCourse =
    dashboardCourses.find(
      (course) => (progress[course.id] || 0) < 100
    ) || null;

  /* =========================
     COURSE DETAILS PAGE
  ========================= */

  if (selectedCourse) {
    const courseProgress = progress[selectedCourse.id] || 0;
    const isEnrolled = enrolledCourses.includes(selectedCourse.id);

    return (
      <div className={`app ${darkMode ? "dark" : ""}`}>
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isLoggedIn={isLoggedIn}
          userName={userName}
          openLogin={openLogin}
          openRegister={openRegister}
          openDashboard={openDashboard}
          handleLogout={handleLogout}
          scrollToSection={scrollToSection}
        />

        <main className="course-details-page">
          <div className="course-details-container">
            <button
              className="back-btn"
              onClick={() => {
                setSelectedCourse(null);
                scrollToSection("courses");
              }}
            >
              ← Back to Courses
            </button>

            <div className="course-details-hero">
              <div className="course-details-content">
                <span className="course-category">
                  {selectedCourse.category}
                </span>

                <h1>{selectedCourse.title}</h1>

                <p>{selectedCourse.description}</p>

                <div className="course-meta">
                  <span>📊 {selectedCourse.level}</span>
                  <span>📚 {selectedCourse.lessons} Lessons</span>
                  <span>⏱️ {selectedCourse.duration}</span>
                </div>

                {isEnrolled && (
                  <div className="course-progress-box">
                    <div className="progress-header">
                      <span>Your Progress</span>
                      <strong>{courseProgress}%</strong>
                    </div>

                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${courseProgress}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                <div className="course-detail-actions">
                  <button
                    className="primary-btn"
                    onClick={() => {
                      if (isEnrolled) {
                        startLearning(selectedCourse);
                      } else {
                        handleEnroll(selectedCourse);
                      }
                    }}
                  >
                    {isEnrolled ? "Continue Learning" : "Enroll Now"}
                  </button>

                  {isEnrolled && (
                    <button
                      className="secondary-btn"
                      onClick={() => startQuiz(selectedCourse)}
                    >
                      Take Quiz
                    </button>
                  )}
                </div>
              </div>

              <div className="course-details-visual">
                <div className="course-icon-large">
                  {selectedCourse.icon}
                </div>

                <span>{selectedCourse.category}</span>
              </div>
            </div>

            <div className="course-content-section">
              <h2>Course Content</h2>

              <div className="course-lessons-list">
                {selectedCourse.lessonList.map((lesson, index) => (
                  <div className="course-lesson-row" key={index}>
                    <div className="lesson-circle">{index + 1}</div>

                    <div>
                      <h3>{lesson}</h3>
                      <p>
                        Lesson {index + 1} of{" "}
                        {selectedCourse.lessonList.length}
                      </p>
                    </div>

                    {courseProgress >=
                      Math.round(
                        ((index + 1) /
                          selectedCourse.lessonList.length) *
                          80
                      ) && (
                      <div className="lesson-check">✓</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        <Footer scrollToSection={scrollToSection} />

        {showAuth && (
          <AuthModal
            authMode={authMode}
            setAuthMode={setAuthMode}
            handleAuth={handleAuth}
            setShowAuth={setShowAuth}
            setAuthError={setAuthError}
            authError={authError}
          />
        )}

        {showEnrollConfirm && (
          <EnrollModal
            course={courseToEnroll}
            confirmEnrollment={confirmEnrollment}
            cancelEnrollment={cancelEnrollment}
          />
        )}
      </div>
    );
  }

  /* =========================
     LEARNING PAGE
  ========================= */

  if (learningCourse) {
    const lessonTitle =
      learningCourse.lessonList[currentLesson];

    const courseProgress = progress[learningCourse.id] || 0;

    return (
      <div className={`app ${darkMode ? "dark" : ""}`}>
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isLoggedIn={isLoggedIn}
          userName={userName}
          openLogin={openLogin}
          openRegister={openRegister}
          openDashboard={openDashboard}
          handleLogout={handleLogout}
          scrollToSection={scrollToSection}
        />

        <main className="learning-page">
          <div className="learning-container">
            <div className="learning-header">
              <div>
                <span className="course-category">
                  {learningCourse.category}
                </span>

                <h1>{learningCourse.title}</h1>

                <p>{learningCourse.description}</p>
              </div>

              <div className="learning-progress-card">
                <strong>{courseProgress}%</strong>
                <span>Course Progress</span>
              </div>
            </div>

            <div className="learning-layout">
              <aside className="lesson-sidebar">
                <h3>Course Lessons</h3>

                {learningCourse.lessonList.map(
                  (lesson, index) => (
                    <button
                      key={index}
                      className={`lesson-item ${
                        currentLesson === index
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        setCurrentLesson(index)
                      }
                    >
                      <span>{index + 1}</span>

                      <div>
                        <strong>{lesson}</strong>
                        <small>Lesson {index + 1}</small>
                      </div>
                    </button>
                  )
                )}
              </aside>

              <section className="lesson-content">
                <span className="lesson-number">
                  LESSON {currentLesson + 1}
                </span>

                <h2>{lessonTitle}</h2>

                <div className="lesson-video-placeholder">
                  <div className="play-icon">▶</div>

                  <h3>Learning Video</h3>

                  <p>
                    Course video content will be available
                    here.
                  </p>
                </div>

                <div className="lesson-actions">
                  <button
                    className="secondary-btn"
                    disabled={currentLesson === 0}
                    onClick={() =>
                      setCurrentLesson((prev) =>
                        Math.max(prev - 1, 0)
                      )
                    }
                  >
                    ← Previous
                  </button>

                  <button
                    className="primary-btn"
                    onClick={completeLesson}
                  >
                    {currentLesson ===
                    learningCourse.lessonList.length - 1
                      ? "Complete Course"
                      : "Complete Lesson"}
                  </button>
                </div>

                <div className="learning-quiz-box">
                  <div>
                    <span>ASSESSMENT</span>
                    <h3>Ready to test your knowledge?</h3>
                  </div>

                  <button
                    className="primary-btn"
                    onClick={() =>
                      startQuiz(learningCourse)
                    }
                  >
                    Take Quiz
                  </button>
                </div>
              </section>
            </div>
          </div>
        </main>

        <Footer scrollToSection={scrollToSection} />
      </div>
    );
  }

  /* =========================
     QUIZ PAGE
  ========================= */

  if (quizCourse) {
    if (quizFinished) {
      const percentage = Math.round(
        (quizScore / quizCourse.quiz.length) * 100
      );

      const passed = percentage >= 60;

      return (
        <div className={`app ${darkMode ? "dark" : ""}`}>
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            isLoggedIn={isLoggedIn}
            userName={userName}
            openLogin={openLogin}
            openRegister={openRegister}
            openDashboard={openDashboard}
            handleLogout={handleLogout}
            scrollToSection={scrollToSection}
          />

          <main className="quiz-page">
            <div className="quiz-result">
              <div className="result-icon">
                {passed ? "🎉" : "📚"}
              </div>

              <span className="quiz-label">
                QUIZ RESULT
              </span>

              <h1>
                {passed
                  ? "Congratulations!"
                  : "Keep Learning!"}
              </h1>

              <p>
                {passed
                  ? "You successfully completed the quiz."
                  : "Review the lessons and try the quiz again."}
              </p>

              <div className="score-circle">
                <strong>{percentage}%</strong>
                <span>
                  {quizScore}/{quizCourse.quiz.length}
                </span>
              </div>

              <p className="score-text">
                You answered {quizScore} out of{" "}
                {quizCourse.quiz.length} questions
                correctly.
              </p>

              <div className="quiz-result-actions">
                <button
                  className="primary-btn"
                  onClick={() =>
                    startQuiz(quizCourse)
                  }
                >
                  Try Again
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => {
                    setQuizCourse(null);
                    setSelectedCourse(quizCourse);
                  }}
                >
                  Back to Course
                </button>
              </div>
            </div>
          </main>
        </div>
      );
    }

    const question = quizCourse.quiz[currentQuestion];

    return (
      <div className={`app ${darkMode ? "dark" : ""}`}>
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isLoggedIn={isLoggedIn}
          userName={userName}
          openLogin={openLogin}
          openRegister={openRegister}
          openDashboard={openDashboard}
          handleLogout={handleLogout}
          scrollToSection={scrollToSection}
        />

        <main className="quiz-page">
          <div className="quiz-container">
            <div className="quiz-header">
              <div>
                <span>{quizCourse.title}</span>
                <h1>Course Quiz</h1>
              </div>

              <div className="quiz-counter">
                <strong>{currentQuestion + 1}</strong>
                {" / "}
                {quizCourse.quiz.length}
              </div>
            </div>

            <div className="quiz-progress">
              <div
                className="quiz-progress-fill"
                style={{
                  width: `${
                    ((currentQuestion + 1) /
                      quizCourse.quiz.length) *
                    100
                  }%`,
                }}
              />
            </div>

            <div className="question-card">
              <span className="question-number">
                QUESTION {currentQuestion + 1}
              </span>

              <h2>{question.question}</h2>

              <div className="answer-options">
                {question.options.map(
                  (option, index) => (
                    <button
                      key={option}
                      className={`answer-option ${
                        selectedAnswer === option
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedAnswer(option)
                      }
                    >
                      <span>
                        {String.fromCharCode(
                          65 + index
                        )}
                      </span>

                      {option}
                    </button>
                  )
                )}
              </div>

              <button
                className="primary-btn quiz-submit-btn"
                disabled={selectedAnswer === null}
                onClick={submitAnswer}
              >
                {currentQuestion ===
                quizCourse.quiz.length - 1
                  ? "Submit Quiz"
                  : "Next Question →"}
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  /* =========================
     DASHBOARD
  ========================= */

  if (showDashboard) {
    return (
      <div className={`app ${darkMode ? "dark" : ""}`}>
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isLoggedIn={isLoggedIn}
          userName={userName}
          openLogin={openLogin}
          openRegister={openRegister}
          openDashboard={openDashboard}
          handleLogout={handleLogout}
          scrollToSection={scrollToSection}
        />

        <main className="dashboard-page">
          <div className="dashboard-container">
            <div className="dashboard-header">
              <p className="dashboard-label">
                STUDENT DASHBOARD
              </p>

              <h1>
                Welcome back, {userName || "Student"} 👋
              </h1>

              <p>
                Keep learning and continue building your
                skills.
              </p>
            </div>

            <div className="dashboard-stats">
              <div className="dashboard-stat-card">
                <div className="stat-icon">📚</div>

                <div>
                  <h3>{dashboardCourses.length}</h3>
                  <p>Enrolled Courses</p>
                </div>
              </div>

              <div className="dashboard-stat-card">
                <div className="stat-icon">🏆</div>

                <div>
                  <h3>{completedCourses.length}</h3>
                  <p>Completed Courses</p>
                </div>
              </div>

              <div className="dashboard-stat-card">
                <div className="stat-icon">📈</div>

                <div>
                  <h3>{overallProgress}%</h3>
                  <p>Overall Progress</p>
                </div>
              </div>
            </div>

            <section className="dashboard-section">
              <div className="section-heading">
                <p>CONTINUE LEARNING</p>
                <h2>Pick up where you left off</h2>
              </div>

              {continueCourse ? (
                <div className="continue-card">
                  <div className="continue-content">
                    <span className="course-category">
                      {continueCourse.category}
                    </span>

                    <h2>{continueCourse.title}</h2>

                    <p>
                      {continueCourse.description}
                    </p>

                    <div className="dashboard-progress">
                      <div className="progress-header">
                        <span>Progress</span>

                        <strong>
                          {progress[
                            continueCourse.id
                          ] || 0}
                          %
                        </strong>
                      </div>

                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${
                              progress[
                                continueCourse.id
                              ] || 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <button
                      className="primary-btn"
                      onClick={() =>
                        startLearning(continueCourse)
                      }
                    >
                      Continue Learning →
                    </button>
                  </div>
                </div>
              ) : (
                <div className="empty-dashboard">
                  <div className="empty-icon">📚</div>

                  <h3>No course in progress</h3>

                  <p>
                    Enroll in a course and start your
                    learning journey.
                  </p>

                  <button
                    className="primary-btn"
                    onClick={() =>
                      scrollToSection("courses")
                    }
                  >
                    Explore Courses
                  </button>
                </div>
              )}
            </section>

            <section className="dashboard-section">
              <div className="section-heading">
                <p>MY COURSES</p>
                <h2>Your enrolled courses</h2>
              </div>

              {dashboardCourses.length > 0 ? (
                <div className="dashboard-course-grid">
                  {dashboardCourses.map((course) => (
                    <div
                      className="dashboard-course-card"
                      key={course.id}
                    >
                      <div className="course-card-top">
                        <span>{course.category}</span>

                        <span>
                          {progress[course.id] || 0}%
                        </span>
                      </div>

                      <h3>{course.title}</h3>

                      <p>{course.description}</p>

                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${
                              progress[course.id] || 0
                            }%`,
                          }}
                        />
                      </div>

                      <br />

                      <button
                        className="secondary-btn"
                        onClick={() =>
                          startLearning(course)
                        }
                      >
                        Continue
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-dashboard">
                  <div className="empty-icon">🎓</div>

                  <h3>No enrolled courses</h3>

                  <p>
                    Start learning by enrolling in your
                    first course.
                  </p>

                  <button
                    className="primary-btn"
                    onClick={() =>
                      scrollToSection("courses")
                    }
                  >
                    Browse Courses
                  </button>
                </div>
              )}
            </section>

            {completedCourses.length > 0 && (
              <section className="dashboard-section">
                <div className="section-heading">
                  <p>ACHIEVEMENTS</p>
                  <h2>Completed courses</h2>
                </div>

                <div className="completed-course-grid">
                  {completedCourses.map((course) => (
                    <div
                      className="completed-course-card"
                      key={course.id}
                    >
                      <div className="completed-icon">
                        ✓
                      </div>

                      <div>
                        <h3>{course.title}</h3>
                        <p>
                          Course completed successfully
                        </p>
                      </div>

                      <button
                        className="secondary-btn"
                        onClick={() =>
                          startQuiz(course)
                        }
                      >
                        Retake Quiz
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>

        <Footer scrollToSection={scrollToSection} />
      </div>
    );
  }

  /* =========================
     HOME PAGE
  ========================= */

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        isLoggedIn={isLoggedIn}
        userName={userName}
        openLogin={openLogin}
        openRegister={openRegister}
        openDashboard={openDashboard}
        handleLogout={handleLogout}
        scrollToSection={scrollToSection}
      />

      <main>
        {/* HERO */}

        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-badge">
              🎓 Modern Learning Platform
            </span>

            <h1>
              Learn skills.
              <br />
              Build your future.
            </h1>

            <p>
              Learnify helps students and beginners learn
              practical technology skills through structured
              courses, interactive lessons and quizzes.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() =>
                  scrollToSection("courses")
                }
              >
                Explore Courses
              </button>

              <button
                className="secondary-btn"
                onClick={() =>
                  scrollToSection("about")
                }
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-circle">🎓</div>

            <div className="hero-card card-one">
              <span>📚</span>
              <strong>Learn</strong>
            </div>

            <div className="hero-card card-two">
              <span>💻</span>
              <strong>Practice</strong>
            </div>

            <div className="hero-card card-three">
              <span>🏆</span>
              <strong>Grow</strong>
            </div>
          </div>
        </section>

        {/* COURSES */}

        <section
          id="courses"
          className="courses-section"
        >
          <div className="section-heading centered">
            <span>OUR COURSES</span>

            <h2>Learn what matters</h2>

            <p>
              Practical courses designed to help you build
              useful skills and grow with confidence.
            </p>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onViewCourse={handleViewCourse}
                onEnroll={handleEnroll}
                enrolled={enrolledCourses.includes(
                  course.id
                )}
              />
            ))}
          </div>
        </section>

        {/* ABOUT */}

        <section
          id="about"
          className="about-section"
        >
          <div className="about-container">
            <div className="about-content">
              <span className="section-label">
                ABOUT LEARNIFY
              </span>

              <h2>
                Learn smarter.
                <br />
                Build better.
              </h2>

              <p className="about-main-text">
                Learnify is a modern learning platform
                designed to help students and beginners
                build practical technology skills through
                structured courses, hands-on learning and
                interactive assessments.
              </p>

              <div className="about-features">
                <div className="about-feature">
                  <span>✓</span>

                  <div>
                    <strong>
                      Structured Courses
                    </strong>

                    <p>
                      Learn concepts step by step.
                    </p>
                  </div>
                </div>

                <div className="about-feature">
                  <span>✓</span>

                  <div>
                    <strong>
                      Practical Learning
                    </strong>

                    <p>
                      Practice skills with real projects.
                    </p>
                  </div>
                </div>

                <div className="about-feature">
                  <span>✓</span>

                  <div>
                    <strong>
                      Progress Tracking
                    </strong>

                    <p>
                      Track your learning journey.
                    </p>
                  </div>
                </div>

                <div className="about-feature">
                  <span>✓</span>

                  <div>
                    <strong>
                      Interactive Quizzes
                    </strong>

                    <p>
                      Test your knowledge instantly.
                    </p>
                  </div>
                </div>
              </div>

              <button
                className="primary-btn about-btn"
                onClick={() =>
                  scrollToSection("courses")
                }
              >
                Explore Courses →
              </button>
            </div>

            <div className="about-visual">
              <div className="about-main-card">
                <div className="about-card-top">
                  <span className="about-card-badge">
                    LEARNIFY
                  </span>

                  <span className="about-card-icon">
                    🎓
                  </span>
                </div>

                <div className="about-card-center">
                  <div className="about-big-icon">
                    📚
                  </div>

                  <h3>
                    Learn. Practice. Grow.
                  </h3>

                  <p>
                    Everything you need to build your
                    skills in one place.
                  </p>
                </div>

                <div className="about-stats">
                  <div>
                    <strong>3+</strong>
                    <span>Courses</span>
                  </div>

                  <div>
                    <strong>15+</strong>
                    <span>Lessons</span>
                  </div>

                  <div>
                    <strong>100%</strong>
                    <span>Practical</span>
                  </div>
                </div>
              </div>

              <div className="about-floating-card about-floating-one">
                <span>⚡</span>

                <div>
                  <strong>Learn Faster</strong>
                  <small>
                    Structured learning
                  </small>
                </div>
              </div>

              <div className="about-floating-card about-floating-two">
                <span>✓</span>

                <div>
                  <strong>Track Progress</strong>
                  <small>
                    Stay consistent
                  </small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section
          id="contact"
          className="contact-section"
        >
          <div className="section-heading centered">
            <span>CONTACT</span>

            <h2>Need help?</h2>

            <p>
              Have a question about Learnify? We are here
              to help.
            </p>
          </div>

          <div className="contact-card">
            <div className="contact-item">
              <span>📧</span>

              <div>
                <h3>Email</h3>
                <p>support@learnify.com</p>
              </div>
            </div>

            <div className="contact-item">
              <span>💬</span>

              <div>
                <h3>Support</h3>
                <p>We're here to help</p>
              </div>
            </div>

            <div className="contact-item">
              <span>🌐</span>

              <div>
                <h3>Online</h3>
                <p>Available anytime</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer scrollToSection={scrollToSection} />

      {showAuth && (
        <AuthModal
          authMode={authMode}
          setAuthMode={setAuthMode}
          handleAuth={handleAuth}
          setShowAuth={setShowAuth}
            setAuthError={setAuthError}
            authError={authError}
        />
      )}

      {showEnrollConfirm && (
        <EnrollModal
          course={courseToEnroll}
          confirmEnrollment={confirmEnrollment}
          cancelEnrollment={cancelEnrollment}
        />
      )}
    </div>
  );
}


/* =========================================
   NAVBAR COMPONENT
========================================= */

function Navbar({
  darkMode,
  setDarkMode,
  isLoggedIn,
  userName,
  openLogin,
  openRegister,
  openDashboard,
  handleLogout,
  scrollToSection,
}) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div
          className="logo"
          onClick={() => scrollToSection("home")}
          style={{ cursor: "pointer" }}
        >
          Learnify
        </div>

        <nav className="nav-links">
          <button onClick={() => scrollToSection("home")}>
            Home
          </button>

          <button
            onClick={() => scrollToSection("courses")}
          >
            Courses
          </button>

          {isLoggedIn && (
            <button onClick={openDashboard}>
              Dashboard
            </button>
          )}

          <button onClick={() => scrollToSection("about")}>
            About
          </button>

          <button
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>
        </nav>

        <div className="nav-actions">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {isLoggedIn ? (
            <>
              <button
                className="user-btn"
                onClick={openDashboard}
              >
                👤 {userName}
              </button>

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="login-btn"
                onClick={openLogin}
              >
                Login
              </button>

              <button
                className="register-btn"
                onClick={openRegister}
              >
                Register
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}


/* =========================================
   AUTH MODAL
========================================= */

function AuthModal({
  authMode,
  setAuthMode,
  handleAuth,
  setShowAuth,
  setAuthError,
  authError,
}) {
  const isRegister = authMode === "register";

  return (
    <div className="modal-overlay">
      <div className="auth-modal">
        <button
          className="modal-close"
          onClick={() => setShowAuth(false)}
        >
          ×
        </button>

        <div className="auth-header">
          <span>{isRegister ? "🎓" : "👋"}</span>

          <h2>
            {isRegister
              ? "Create your account"
              : "Welcome back"}
          </h2>

          <p>
            {isRegister
              ? "Start your learning journey with Learnify."
              : "Login to continue learning."}
          </p>
        </div>

        <form onSubmit={handleAuth}>
          {isRegister && (
            <div className="form-group">
              <label>Full Name</label>

              <input
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email</label>

            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              minLength="6"
              required
            />
          </div>

          {isRegister && (
            <div className="form-group">
              <label>Confirm Password</label>

              <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                minLength="6"
                required
              />
            </div>
          )}

          {authError && (
            <p
              style={{
                margin: "10px 0",
                color: "#dc2626",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              {authError}
            </p>
          )}

          <button
            type="submit"
            className="primary-btn auth-submit"
          >
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}{" "}

            <button
              type="button"
              onClick={() => {
                setAuthError("");
                setAuthMode(
                  isRegister ? "login" : "register"
                );
              }}
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}


/* =========================================
   ENROLL MODAL
========================================= */

function EnrollModal({
  course,
  confirmEnrollment,
  cancelEnrollment,
}) {
  if (!course) return null;

  return (
    <div className="modal-overlay">
      <div className="enroll-modal">
        <button
          className="modal-close"
          onClick={cancelEnrollment}
        >
          ×
        </button>

        <div className="enroll-icon">🎓</div>

        <h2>Enroll in this course?</h2>

        <p>
          You are about to enroll in{" "}
          <strong>{course.title}</strong>.
        </p>

        <div className="enroll-actions">
          <button
            className="secondary-btn"
            onClick={cancelEnrollment}
          >
            Cancel
          </button>

          <button
            className="primary-btn"
            onClick={confirmEnrollment}
          >
            Confirm Enrollment
          </button>
        </div>
      </div>
    </div>
  );
}


/* =========================================
   FOOTER
========================================= */

function Footer({ scrollToSection }) {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2>Learnify</h2>

          <p>
            A modern learning platform for students and
            beginners who want to build practical skills.
          </p>
        </div>

        <div className="footer-links">
          <h3>Platform</h3>

          <button
            onClick={() => scrollToSection("courses")}
          >
            Courses
          </button>

          <button
            onClick={() => scrollToSection("about")}
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </button>
        </div>

        <div className="footer-links">
          <h3>Learn</h3>

          <button
            onClick={() => scrollToSection("courses")}
          >
            Development
          </button>

          <button
            onClick={() => scrollToSection("courses")}
          >
            Design
          </button>

          <button
            onClick={() => scrollToSection("courses")}
          >
            All Courses
          </button>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Learnify. All rights reserved.
      </div>
    </footer>
  );
}

export default App;
