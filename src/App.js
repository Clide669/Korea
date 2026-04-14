import { useState } from 'react';
import AboutMe from './AboutMe';
import Education from './Education';
import Experience from './Experience';
import Skills from './Skills';
import Contact from './Contact';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900 font-sans transition-colors duration-500 dark:bg-gray-900 dark:text-white">
        <header className="bg-blue-600 text-white py-10 text-center shadow-md transition-all duration-500 dark:bg-gray-800">
          <h1 className="text-3xl md:text-5xl font-bold">My Portfolio</h1>
          <p className="mt-2 text-base md:text-xl">
            Welcome to my personal portfolio website
          </p>

          <button
            onClick={toggleDarkMode}
            className="mt-5 bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 dark:bg-blue-600 dark:text-white dark:border dark:border-white"
          >
            {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </header>

        <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-10 w-full">
          <AboutMe />
          <Education />
          <Experience />
          <Skills />
          <Contact />
        </main>

        <footer className="bg-blue-600 text-white text-center py-6 mt-8 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-2">My Contacts</h3>
          <p>Email: clydezhaideeabuan@gmail.com</p>
          <p>Facebook: Clyde Abuan</p>
          <p>GitHub: github.com/Clide669</p>
          <p className="mt-3 text-sm opacity-90">
            © 2026 My Portfolio. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;