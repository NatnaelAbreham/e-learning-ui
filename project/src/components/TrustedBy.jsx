const TrustedBy = () => {
  const companies = [
    "Cognizant",
    "Lowe's",
    "Wipro",
    "BOSCH",
    "L&T",
    "Flipkart",
    "Deloitte",
    "IBM",
    "Amazon",
    "Infosys",
  ];

  return (
    <section className="py-14 bg-white border-y border-gray-100">

      <div className="container-custom">

        {/* Heading */}
        <div className="text-center mb-10">

          <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
            Trusted by professionals at
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Learners from top global companies upgrade their careers with us
          </p>

        </div>

        {/* Logo Strip */}
        <div className="relative overflow-hidden">

          <div className="flex gap-10 md:gap-16 items-center justify-center flex-wrap opacity-80">

            {companies.map((company, idx) => (
              <div
                key={idx}
                className="text-gray-500 font-semibold text-base md:text-lg grayscale hover:grayscale-0 hover:text-gray-900 transition-all duration-300 hover:scale-105"
              >
                {company}
              </div>
            ))}

          </div>

        </div>

        {/* Soft divider glow */}
        <div className="mt-10 flex justify-center">
          <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent"></div>
        </div>

      </div>

    </section>
  );
};

export default TrustedBy;