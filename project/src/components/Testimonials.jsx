import { useRef } from "react";

const Testimonials = () => {
  const scrollRef = useRef(null);

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Data Analyst",
      company: "Amazon",
      text: "Got 65% salary hike after completing the AI program. The real-world projects helped me crack top MNC interviews.",
      rating: 5,
      image: "PS",
    },
    {
      name: "Rahul Mehta",
      role: "SAP Consultant",
      company: "Deloitte",
      text: "The mentorship and real industry simulations made a huge difference in my career growth.",
      rating: 5,
      image: "RM",
    },
    {
      name: "Anjali Nair",
      role: "Power BI Developer",
      company: "Flipkart",
      text: "Placement support and resume building sessions helped me land my dream job.",
      rating: 5,
      image: "AN",
    },
    {
      name: "Vikram Singh",
      role: "Project Manager",
      company: "IBM",
      text: "PMP training was extremely practical. Passed in first attempt with confidence.",
      rating: 4.8,
      image: "VS",
    },
  ];

  const googleReviews = [
    {
      name: "Suresh K.",
      text: "Excellent training and strong placement support.",
      rating: 5,
      date: "2 weeks ago",
    },
    {
      name: "Divya Reddy",
      text: "Got hired at Infosys. Curriculum is industry-relevant.",
      rating: 5,
      date: "1 month ago",
    },
    {
      name: "Amit Patel",
      text: "SAP course gave me real career advantage.",
      rating: 4.9,
      date: "3 weeks ago",
    },
    {
      name: "Kavita Iyer",
      text: "Amazing career growth after certification.",
      rating: 5,
      date: "5 days ago",
    },
  ];

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -380 : 380,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-24 bg-white">

      <div className="container-custom">

        {/* HEADER */}
        <div className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Learners Say
          </h2>

          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            Real stories from learners who transformed their careers with Techvibz Academy
          </p>

        </div>

        {/* STATS HIGHLIGHTS */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">

          <div className="bg-blue-50 rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold text-primary">92%</div>
            <p className="text-gray-700 mt-2 font-medium">
              Reported career growth after training
            </p>
          </div>

          <div className="bg-green-50 rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold text-primary">70%</div>
            <p className="text-gray-700 mt-2 font-medium">
              Increase in interview selection rate
            </p>
          </div>

          <div className="bg-purple-50 rounded-2xl p-6 text-center">
            <div className="text-4xl font-bold text-primary">90%</div>
            <p className="text-gray-700 mt-2 font-medium">
              Skills matched with industry standards
            </p>
          </div>

        </div>

        {/* TESTIMONIAL CAROUSEL */}
        <div className="relative mb-20">

          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10"
          >
            ‹
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4"
          >

            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="min-w-[320px] bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition"
              >

                {/* User */}
                <div className="flex items-center gap-3 mb-4">

                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                    {t.image}
                  </div>

                  <div>
                    <div className="font-semibold text-gray-900">
                      {t.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {t.role} • {t.company}
                    </div>
                  </div>

                </div>

                {/* Rating */}
                <div className="text-yellow-500 text-sm mb-3">
                  {"★".repeat(Math.floor(t.rating))}
                </div>

                {/* Text */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  “{t.text}”
                </p>

              </div>
            ))}

          </div>

          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10"
          >
            ›
          </button>

        </div>

        {/* GOOGLE REVIEWS */}
        <div>

          <h3 className="text-xl font-semibold text-center mb-10 flex items-center justify-center gap-2">
            <span className="text-red-500">G</span> Google Reviews
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            {googleReviews.map((r, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition"
              >

                <div className="text-yellow-500 text-sm mb-2">
                  {"★".repeat(Math.floor(r.rating))}
                </div>

                <p className="text-gray-600 text-sm mb-4">
                  “{r.text}”
                </p>

                <div className="flex justify-between text-xs text-gray-500">
                  <span className="font-medium text-gray-700">
                    {r.name}
                  </span>
                  <span>{r.date}</span>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Testimonials;