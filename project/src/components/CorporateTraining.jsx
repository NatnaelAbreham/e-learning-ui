const CorporateTraining = () => {
  return (
    <section className="relative py-24 bg-primary text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">

        {/* Badge */}
        <div className="text-center mb-6">
          <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium">
            Enterprise Learning Solutions
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-6 leading-tight">
          Accelerate Your Business with{" "}
          <span className="text-yellow-300">Techvibz</span>
        </h2>

        {/* Description */}
        <p className="text-center text-white/90 text-base md:text-lg max-w-4xl mx-auto leading-relaxed mb-10">
          Empower your workforce with industry-focused corporate training designed
          to accelerate digital transformation. We help teams build job-ready
          skills in AI, Data Analytics, Cloud, SAP, Cybersecurity, and more —
          delivered by experienced industry experts.
        </p>

        {/* Key Highlights */}
        <div className="grid md:grid-cols-3 gap-6 text-center mb-12">

          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-2xl font-bold">AI • Cloud • Data</div>
            <div className="text-sm text-white/80 mt-2">Modern Tech Coverage</div>
          </div>

          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-2xl font-bold">Expert Trainers</div>
            <div className="text-sm text-white/80 mt-2">Industry Professionals</div>
          </div>

          <div className="bg-white/10 rounded-2xl p-6">
            <div className="text-2xl font-bold">Business Impact</div>
            <div className="text-sm text-white/80 mt-2">Real ROI Training</div>
          </div>

        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition hover:scale-105 shadow-lg">
            Request Corporate Training →
          </button>

          <p className="text-white/70 text-sm mt-4">
            Trusted by growing enterprises and Fortune-level organizations
          </p>
        </div>

      </div>
    </section>
  );
};

export default CorporateTraining;