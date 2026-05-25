const Certifications = () => {
  const logos = [
    { name: "Microsoft", icon: "fab fa-microsoft" },
    { name: "Amazon", icon: "fab fa-amazon" },
    { name: "SAP", icon: "fas fa-database" },
    { name: "PMP", icon: "fas fa-certificate" },
    { name: "Axelos", icon: "fas fa-chart-line" },
    { name: "IBM", icon: "fas fa-cloud" },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="container-custom text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Earn industry-recognized certifications from
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-14 text-base md:text-lg leading-relaxed">
          Our programs are designed in line with current industry standards to help you gain certifications valued by leading employers worldwide.
        </p>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 md:gap-10">

          {logos.map((logo, idx) => (
            <div
              key={idx}
              className="group flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg hover:border-primary/20 transition-all duration-300"
            >

              {/* Icon */}
              <div className="text-3xl text-gray-400 group-hover:text-primary transition">
                <i className={logo.icon}></i>
              </div>

              {/* Name */}
              <div className="text-sm md:text-base font-semibold text-gray-600 group-hover:text-gray-900 transition">
                {logo.name}
              </div>

            </div>
          ))}

        </div>

        {/* Bottom subtle line */}
        <div className="mt-14 flex justify-center">
          <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
        </div>

      </div>

    </section>
  );
};

export default Certifications;