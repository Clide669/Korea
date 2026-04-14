import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      <header className="bg-blue-600 text-white py-10 text-center shadow-md">
        <h1 className="text-4xl font-bold">My Portfolio</h1>
        <p className="mt-2 text-lg">Welcome to my personal portfolio website</p>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}