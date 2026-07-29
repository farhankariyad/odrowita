import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

function Contact() {
  function handleSubmit(event) {
    event.preventDefault();

    alert("Thank you! Your message has been sent successfully.");
  }

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="container-custom">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary font-semibold uppercase tracking-wider">
            Contact
          </span>

          <h2 className="section-title mt-3">
            Let's Discuss Your Business
          </h2>

          <p className="section-subtitle mt-6">
            We'd be pleased to learn more about your business and discuss
            how our consultancy services can support your objectives.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mt-16">

          {/* Left Side */}

          <div>

            <h3 className="text-3xl font-bold text-slate-800">
              Odrowita Doradztwo Biznesowe Sp. z o.o.
            </h3>

            <p className="mt-6 text-slate-600 leading-8">
              Professional Business Consultancy providing strategic advice,
              operational support and practical business solutions for
              entrepreneurs, SMEs and organisations.
            </p>

            <div className="space-y-8 mt-12">

              <div className="flex items-start gap-5">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--primary-light)",
                    color: "var(--primary)",
                  }}
                >
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h4 className="font-bold text-lg">
                    Location
                  </h4>

                  <p className="text-slate-600">
                    Szczecin, Poland
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--primary-light)",
                    color: "var(--primary)",
                  }}
                >
                  <FaEnvelope />
                </div>

                <div>
                  <h4 className="font-bold text-lg">
                    Email
                  </h4>

                  <p className="text-slate-600">
                    info@yourdomain.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--primary-light)",
                    color: "var(--primary)",
                  }}
                >
                  <FaPhoneAlt />
                </div>

                <div>
                  <h4 className="font-bold text-lg">
                    Phone
                  </h4>

                  <p className="text-slate-600">
                    +48 XXX XXX XXX
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-lg p-8 space-y-6"
          >

            <div>
              <label className="font-medium text-slate-700">
                Name
              </label>

              <input
                type="text"
                placeholder="Your Name"
                className="mt-2 w-full border border-slate-300 rounded-xl px-4 py-3 outline-none border-primary focus:border-primary"
              />
            </div>

            <div>
              <label className="font-medium text-slate-700">
                Company
              </label>

              <input
                type="text"
                placeholder="Company Name"
                className="mt-2 w-full border border-slate-300 rounded-xl px-4 py-3 outline-none border-primary focus:border-primary"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="font-medium text-slate-700">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Email Address"
                  className="mt-2 w-full border border-slate-300 rounded-xl px-4 py-3 outline-none border-primary focus:border-primary"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700">
                  Phone
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  pattern="[0-9]{9,15}"
                  title="Please enter a valid phone number (9-15 digits)"
                  className="mt-2 w-full border border-slate-300 rounded-xl px-4 py-3 outline-none border-primary focus:border-primary"
                />
              </div>

            </div>

            <div>
              <label className="font-medium text-slate-700">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Tell us about your business..."
                className="mt-2 w-full border border-slate-300 rounded-xl px-4 py-3 outline-none resize-none border-primary focus:border-primary"
              ></textarea>
            </div>

            <button
              type="submit"
              className="primary-btn w-full cursor-pointer"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;