const ExpertGuidance = () => {
  const stats = [
    {
      number: "500+",
      label: "Expert Trainers",
      icon: "fa-chalkboard-user",
    },
    {
      number: "30+",
      label: "Technologies Covered",
      icon: "fa-microchip",
    },
    {
      number: "8+",
      label: "Years Industry Experience",
      icon: "fa-calendar-check",
    },
    {
      number: "3000+",
      label: "Hours of Training Delivered",
      icon: "fa-clock",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">

      <div className="container-custom text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Expert Guidance
        </h2>

        <p className="text-gray-600 text-base md:text-lg mb-14">
          Learn from real-world professionals with proven industry experience
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
            >

              {/* Icon */}
              <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition">
                <i
                  className={`fas ${stat.icon} text-xl text-primary group-hover:text-white transition`}
                ></i>
              </div>

              {/* Number */}
              <div className="text-4xl font-bold text-primary mb-2">
                {stat.number}
              </div>

              {/* Label */}
              <div className="text-gray-600 text-sm md:text-base font-medium">
                {stat.label}
              </div>

              {/* subtle hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-primary/5 transition pointer-events-none"></div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default ExpertGuidance;