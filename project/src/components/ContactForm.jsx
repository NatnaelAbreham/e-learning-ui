import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const courses = [
    "Artificial Intelligence",
    "Microsoft Power Platform",
    "SAP Program",
    "Leadership & PMP",
    "Data Science",
    "Cybersecurity",
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: "", email: "", mobile: "", course: "" });
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">

      <div className="container-custom max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Still Have Questions?
          </h2>

          <p className="text-gray-600 text-base md:text-lg">
            Talk to our experts and get personalized career guidance
          </p>

        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-10">

          <form onSubmit={handleSubmit}>

            <div className="grid md:grid-cols-2 gap-6">

              {/* Name */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  required
                />
              </div>

              {/* Mobile */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  required
                />
              </div>

              {/* Course */}
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Select Course
                </label>
                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition"
                  required
                >
                  <option value="">Choose a course</option>
                  {courses.map((course, idx) => (
                    <option key={idx} value={course}>
                      {course}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* CTA */}
            <button
              type="submit"
              className="mt-8 w-full bg-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition hover:scale-[1.01] shadow-md"
            >
              Request Free Consultation
            </button>

            {/* Success Message */}
            {submitted && (
              <div className="mt-5 p-3 bg-green-50 text-green-700 rounded-lg text-center text-sm">
                ✓ Our expert will contact you shortly.
              </div>
            )}

          </form>

        </div>

      </div>

    </section>
  );
};

export default ContactForm;