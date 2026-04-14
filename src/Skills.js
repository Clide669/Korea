const skills = [
  'CISCO',
  'CCNA',
  'JavaScript',
  'CSS',
  'Tailwind CSS',
  'HTML',
];

function Skills() {
  return (
    <section className="bg-white shadow-md rounded-xl p-6 mb-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl dark:bg-gray-800">
      <h2 className="text-2xl font-bold text-blue-600 mb-3 dark:text-blue-400">
        Skills
      </h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium transition duration-300 hover:scale-110 hover:bg-blue-200 dark:bg-gray-700 dark:text-blue-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;