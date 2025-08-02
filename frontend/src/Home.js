import React from 'react';
import Nav from './Nav';

const Home = () => {
  const handleLogout = () => {
    // Optionally clear auth state here
    // e.g., localStorage.removeItem('token');
  };
  return (
    <>
      <Nav showLogout={true} onLogout={handleLogout} />
      <div className="home-bg">
        <div className="home-intro">
          <img className="home-img" src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=400&q=80" alt="Python Learning" />
          <div className="home-intro-text">
            <h1>Welcome to Python Learning Hub!</h1>
            <p>Master Python with interactive tutorials, guides, and resources for all ages. Start your journey today!</p>
          </div>
        </div>

        {/* Help Section */}
        <div className="help-section">
          <h3>❓ Need Help?</h3>
          <ul>
            <li>Check out our <a href="https://www.geeksforgeeks.org/python-programming-language/" target="_blank" rel="noopener noreferrer">Python Q&A</a></li>
            <li>Ask questions in the <a href="https://stackoverflow.com/questions/tagged/python" target="_blank" rel="noopener noreferrer">Python StackOverflow</a></li>
            <li>Read the <a href="https://docs.python.org/3/tutorial/" target="_blank" rel="noopener noreferrer">Official Python Docs</a></li>
          </ul>
        </div>

        {/* Lateral Section */}
        <div className="lateral-section">
          <h3>🌟 Explore More</h3>
          <ul>
            <li><a href="https://realpython.com/" target="_blank" rel="noopener noreferrer">Real Python</a></li>
            <li><a href="https://www.programiz.com/python-programming" target="_blank" rel="noopener noreferrer">Programiz Python</a></li>
            <li><a href="https://www.tutorialspoint.com/python/index.htm" target="_blank" rel="noopener noreferrer">TutorialsPoint Python</a></li>
            <li><a href="https://pythonbasics.org/" target="_blank" rel="noopener noreferrer">Python Basics</a></li>
          </ul>
        </div>

        {/* Carousel Section */}
        <div className="carousel-section">
          <h3>🧭 Other Python Tutorials</h3>
          <div className="carousel">
            <a className="carousel-card" href="https://www.learnpython.org/" target="_blank" rel="noopener noreferrer">
              <img src="https://www.learnpython.org/static/img/python-logo.png" alt="LearnPython" />
              <span>LearnPython.org</span>
            </a>
            <a className="carousel-card" href="https://www.codecademy.com/learn/learn-python-3" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn.worldvectorlogo.com/logos/codecademy.svg" alt="Codecademy" />
              <span>Codecademy Python</span>
            </a>
            <a className="carousel-card" href="https://edube.org/study/pe1" target="_blank" rel="noopener noreferrer">
              <img src="https://edube.org/images/logo.png" alt="Edube" />
              <span>Edube Python</span>
            </a>
            <a className="carousel-card" href="https://www.freecodecamp.org/news/learning-python-from-zero-to-hero-120ea540b567/" target="_blank" rel="noopener noreferrer">
              <img src="https://cdn.freecodecamp.org/platform/universal/fcc_primary.svg" alt="freeCodeCamp" />
              <span>freeCodeCamp Python</span>
            </a>
          </div>
        </div>

        <div className="tutorial-banner">🔥 Today's Featured: <a href="https://www.w3schools.com/python/" target="_blank" rel="noopener noreferrer">Python Tutorial (W3Schools)</a></div>
        <div className="card-grid">
          {/* Python Card */}
          <div className="home-card">
            <h2>🐍 Python</h2>
            <p>Start learning Python programming with interactive tutorials and examples.</p>
            <a className="card-link" href="https://www.w3schools.com/python/" target="_blank" rel="noopener noreferrer">Python Tutorial (W3Schools)</a>
          </div>
          {/* ReadMe/Docs Card */}
          <div className="home-card">
            <h2>📖 ReadMe & Docs</h2>
            <p>Read the documentation and guides to get started with your project.</p>
            <a className="card-link" href="https://www.w3schools.com/python/python_intro.asp" target="_blank" rel="noopener noreferrer">Python Docs (W3Schools)</a>
          </div>
          {/* Kids Card */}
          <div className="home-card">
            <h2>🧒 Kids</h2>
            <p>Fun and easy Python resources for kids and beginners.</p>
            <a className="card-link" href="https://www.w3schools.com/python/python_kids.asp" target="_blank" rel="noopener noreferrer">Python for Kids (W3Schools)</a>
          </div>
        </div>
        <footer className="footer">
          <span>© 2025 Python Learning Hub. All rights reserved.</span>
        </footer>
      </div>
    </>
  );
};

export default Home;
