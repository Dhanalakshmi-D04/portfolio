const Skills = () => {
  const skills = [
    "Python",
    "Computer Vision",
    "OpenCV",
    "TensorFlow",
    "Machine Learning",
    "Flask",
    "MySQL",
    "Git & GitHub",
  ];

  return (
    <section id="skills" className="py-16 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          My Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-gray-800 text-center py-4 rounded-xl hover:bg-indigo-500 transition duration-300"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
