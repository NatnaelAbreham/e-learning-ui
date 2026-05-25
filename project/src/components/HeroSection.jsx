const HeroSection = () => {
  const floatingPoints = [
    { stat: "60%", label: "Achieved Salary Hike after training" },
    { stat: "40%", label: "Faster Promotions" },
    { stat: "Fortune 500", label: "Trusted by Companies" },
    { stat: "70+", label: "Corporate Clients" },
  ];

  return (
    <section className="bg-gradient-to-b from-white via-gray-50 to-white py-20 md:py-28">

      <div className="container-custom">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-primary text-sm font-medium mb-6">
              🚀 Career-Focused Learning Platform
            </div>

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900 mb-6">
              Accelerate Your Career with{" "}
              <span className="text-primary">Industry-Recognized Skills</span>
            </h1>

            {/* Subtext */}
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Learn from industry experts, build real-world projects, and get
              job-ready with certifications trusted by top companies.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">

              <button className="btn-primary text-lg px-8 py-4">
                Explore Courses
              </button>

              <button className="btn-outline text-lg px-8 py-4">
                Talk to Expert
              </button>

            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

              <div>
                <div className="text-3xl font-bold text-primary">15,000+</div>
                <div className="text-sm text-gray-600">Learners</div>
              </div>

              <div>
                <div className="text-3xl font-bold text-primary">4.8/5</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>

              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-gray-600">Expert Trainers</div>
              </div>

              <div>
                <div className="text-3xl font-bold text-primary">98%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="relative">

            {/* Floating Cards */}
            <div className="grid grid-cols-2 gap-5">

              {floatingPoints.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary">
                    {item.stat}
                  </div>
                  <div className="text-xs md:text-sm text-gray-500 mt-2">
                    {item.label}
                  </div>
                </div>
              ))}

            </div>

            {/* Soft background glow */}
            <div className="absolute -z-10 top-10 left-10 w-72 h-72 bg-primary/10 blur-3xl rounded-full"></div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;