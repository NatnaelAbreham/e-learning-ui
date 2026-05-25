const FinalCTA = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-primary to-blue-700 text-white relative overflow-hidden">

      {/* Background glow effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
          Start Your Career Transformation Today
        </h2>

        {/* Subtext */}
        <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto mb-10">
          Join <span className="font-semibold">15,000+ learners</span> who are already
          building future-ready careers with industry-focused training programs.
        </p>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-8 mb-10 text-white/90 text-sm">

          <div>
            <div className="text-2xl font-bold text-white">98%</div>
            <div>Success Rate</div>
          </div>

          <div>
            <div className="text-2xl font-bold text-white">500+</div>
            <div>Expert Trainers</div>
          </div>

          <div>
            <div className="text-2xl font-bold text-white">70+</div>
            <div>Corporate Clients</div>
          </div>

        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <button className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg">
            Enroll Now
          </button>

          <button className="border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-primary transition-all duration-300">
            Talk to an Expert
          </button>

        </div>

        {/* Small note */}
        <p className="mt-6 text-white/80 text-sm">
          Limited seats available for upcoming batches
        </p>

      </div>

    </section>
  );
};

export default FinalCTA;