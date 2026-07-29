import {
  FaBullseye,
  FaEye,
  FaHandshake,
  FaUserTie,
  FaLightbulb,
  FaShieldAlt,
} from "react-icons/fa";

const values = [
  {
    icon: <FaUserTie size={28} />,
    title: "Professionalism",
    description:
      "Delivering expert consultancy with high standards, industry knowledge and dependable service.",
  },
  {
    icon: <FaShieldAlt size={28} />,
    title: "Integrity",
    description:
      "Building trust through honesty, transparency and ethical business practices.",
  },
  {
    icon: <FaHandshake size={28} />,
    title: "Client Focus",
    description:
      "Understanding every client's objectives and providing tailored business solutions.",
  },
  {
    icon: <FaLightbulb size={28} />,
    title: "Innovation",
    description:
      "Applying practical and forward-thinking strategies to help businesses adapt and grow.",
  },
];

function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container-custom">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary font-semibold uppercase tracking-wider">
            About Us
          </span>

          <h2 className="section-title mt-3">
            Who We Are
          </h2>

          <p className="section-subtitle mt-6">
            Odrowita Doradztwo Biznesowe Sp. z o.o. is a professional
            business consultancy committed to supporting businesses through
            strategic advice, operational excellence and sustainable growth.
            We believe successful businesses are built on informed decisions,
            efficient processes and trusted partnerships.
          </p>
        </div>

        {/* Mission & Vision */}

        <div className="grid lg:grid-cols-2 gap-10 mt-20">
          <div className="bg-slate-50 rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style={{
                backgroundColor: "var(--primary-light)",
                color: "var(--primary)",
              }}
            >
              <FaBullseye size={30} />
            </div>

            <h3 className="text-2xl font-bold text-slate-800">
              Our Mission
            </h3>

            <p className="mt-5 text-slate-600 leading-8">
              To deliver practical consultancy solutions that create measurable
              value and long-term business success.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 shadow-sm hover:shadow-lg transition">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center mb-6"
              style={{
                backgroundColor: "var(--primary-light)",
                color: "var(--primary)",
              }}
            >
              <FaEye size={30} />
            </div>

            <h3 className="text-2xl font-bold text-slate-800">
              Our Vision
            </h3>

            <p className="mt-5 text-slate-600 leading-8">
              To become a trusted consultancy recognised for professionalism,
              integrity and client-focused advisory services across Poland and
              beyond.
            </p>
          </div>
        </div>

        {/* Core Values */}

        <div className="mt-24">
          <div className="text-center">
            <h2 className="section-title">
              Our Core Values
            </h2>

            <p className="section-subtitle mt-4 max-w-2xl mx-auto">
              Every partnership is built on values that guide our work and
              strengthen long-term relationships with our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-14">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl border border-slate-200 p-8 hover:-translate-y-2 hover:shadow-xl transition duration-300"
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--primary-light)",
                    color: "var(--primary)",
                  }}
                >
                  {value.icon}
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-800">
                  {value.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}

        <div
          className="mt-24 rounded-3xl px-10 py-16 text-center text-white"
          style={{ backgroundColor: "var(--primary)" }}
        >
          <h2 className="text-4xl font-bold">
            Supporting Sustainable Business Growth
          </h2>

          <p
            className="mt-6 max-w-3xl mx-auto leading-8"
            style={{ color: "var(--primary-light)" }}
          >
            Our consultancy combines strategic thinking, operational excellence
            and practical business expertise to help organisations make informed
            decisions, improve performance and achieve long-term success.
          </p>

          <a
            href="#services"
            className="inline-block mt-10 bg-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-100 transition"
            style={{ color: "var(--primary)" }}
          >
            Explore Our Services
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;