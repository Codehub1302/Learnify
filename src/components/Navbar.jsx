function Navbar({
  darkMode,
  setDarkMode,
  isLoggedIn,
  userName,
  openLogin,
  openRegister,
  handleLogout,
  openDashboard,
  goToSection,
}) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div
          className="logo"
          onClick={() => goToSection("home")}
          style={{ cursor: "pointer" }}
        >
          Learnify
        </div>

        <div className="nav-links">
          <button onClick={() => goToSection("home")}>Home</button>

          <button onClick={() => goToSection("courses")}>
            Courses
          </button>

          {isLoggedIn && (
            <button onClick={openDashboard}>
              Dashboard
            </button>
          )}

          <button onClick={() => goToSection("about")}>
            About
          </button>

          <button onClick={() => goToSection("contact")}>
            Contact
          </button>
        </div>

        <div className="nav-actions">
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
            title="Toggle theme"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {!isLoggedIn ? (
            <>
              <button className="login-btn" onClick={openLogin}>
                Login
              </button>

              <button className="register-btn" onClick={openRegister}>
                Register
              </button>
            </>
          ) : (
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
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;