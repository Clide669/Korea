const experiences = [
  {
    year: '2023',
    title: 'Started Learning how to configure CISCO switches and routers',
    description: 'Internship at another school motivated me to learn configurations on Mikrotik and CISCO devices',
  },
  {
    year: '2025-26',
    title: 'Built School Projects',
    description: 'Created simple websites and collaborated on group presentations and documentation.',
  },
  {
    year: '2026',
    title: 'Finished 3 CCNAs',
    description: 'Finished 3 CCNAs due to major subjects.',
  },
];

function Experience() {
  return (
    <section className="bg-white shadow-md rounded-xl p-6 mb-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl dark:bg-gray-800">
      <h2 className="text-2xl font-bold text-blue-600 mb-5 dark:text-blue-400">
        Experience Timeline
      </h2>

      <div className="space-y-4">
        {experiences.map((item, index) => (
          <div
            key={index}
            className="border-l-4 border-blue-600 pl-4 py-2 hover:bg-blue-50 rounded-md transition duration-300 dark:border-blue-400 dark:hover:bg-gray-700"
          >
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              {item.year}
            </p>
            <h3 className="text-lg font-bold dark:text-white">{item.title}</h3>
            <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;