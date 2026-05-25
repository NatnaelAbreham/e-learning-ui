const WhyUs = () => {
  const features = [
    {
      title: "Outcome Focused",
      subtitle: "Learn from the industry's finest",
      desc: "Gain knowledge from seasoned professionals who have built teams at top MNCs and delivered real business impact.",
      icon: "fa-trophy",
    },
    {
      title: "Action Driven Learning",
      subtitle: "Real projects. Real impact.",
      desc: "Work on live, industry-relevant projects that help you build a strong portfolio employers actually value.",
      icon: "fa-rocket",
    },
    {
      title: "Career Support System",
      subtitle: "We prepare you beyond the classroom",
      desc: "From resume building to LinkedIn optimization and interview prep, we guide you until you are job-ready.",
      icon: "fa-graduation-cap",
    },
    {
      title: "Flexible Learning",
      subtitle: "Designed for working professionals",
      desc: "Attend live sessions with flexible scheduling and real-time mentor support.",
      icon: "fa-clock",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">

      <div className="container-custom">

        {/* Header */}
        <div className="text-center mb-14">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Our Programs Deliver Results
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            A structured learning system designed to turn skills into real career outcomes
          </p>

        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">

          {features.map((item, idx) => (
            <div
              key={idx}
              className="group relative bg-white border border-gray-100 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >

              {/* Icon */}
              <div className="w-14 h-14 mb-6 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition">
                <i
                  className={`fas ${item.icon} text-xl text-primary group-hover:text-white transition`}
                ></i>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary transition">
                {item.title}
              </h3>

              {/* Subtitle */}
              <p className="text-sm font-medium text-gray-600 mb-3">
                {item.subtitle}
              </p>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-primary/5 transition pointer-events-none"></div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WhyUs;