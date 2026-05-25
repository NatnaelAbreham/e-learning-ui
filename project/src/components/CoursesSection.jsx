const CoursesSection = () => {
  const courses = [
    {
      name: "Artificial Intelligence",
      desc: "GEN AI | Amazon Certified AI Practitioner | IBM AI Developer",
      icon: "fa-robot",
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Microsoft",
      desc: "Power Automate | Power BI | Power Apps",
      icon: "fa-microsoft",
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "SAP",
      desc: "SAP MM | SAP ABAP | SAP EWM",
      icon: "fa-database",
      color: "from-green-500 to-teal-500",
    },
    {
      name: "Leadership",
      desc: "PMP | ITIL 4 | ITIL 5",
      icon: "fa-chart-line",
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Data Science",
      desc: "Python | SQL | Tableau | Cloud Data Engineering",
      icon: "fa-chart-bar",
      color: "from-indigo-500 to-purple-500",
    },
    {
      name: "Cybersecurity",
      desc: "CEH | Security+ | Risk Management",
      icon: "fa-shield-alt",
      color: "from-red-500 to-orange-500",
    },
  ];

  return (
    <section className="py-24 bg-white">

      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-14">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Industry-Focused Training Programs
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            Learn job-ready skills with structured programs designed by industry experts
            to help you succeed in real-world careers.
          </p>

        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {courses.map((course, idx) => (
            <div
              key={idx}
              className="group relative bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >

              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-r ${course.color}
                flex items-center justify-center mb-5 shadow-md`}
              >
                <i className={`fas ${course.icon} text-white text-xl`}></i>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition">
                {course.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {course.desc}
              </p>

              {/* CTA */}
              <div className="mt-6 flex items-center text-primary font-semibold text-sm cursor-pointer group-hover:gap-2 transition-all gap-1">
                Explore Program
                <i className="fas fa-arrow-right text-xs"></i>
              </div>

              {/* subtle glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-primary/5 pointer-events-none"></div>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">

          <button className="btn-primary px-10 py-4 text-lg">
            View All Courses
          </button>

          <p className="text-sm text-gray-500 mt-4">
            Updated weekly with industry-relevant skills
          </p>

        </div>

      </div>

    </section>
  );
};

export default CoursesSection;