import {
  FaLandmark,
  FaMapMarkedAlt,
  FaUsers,
  FaEuroSign,
  FaIndustry,
  FaHandshake,
} from "react-icons/fa";

const reasons = [
  {
    icon: <FaLandmark size={32} />,
    title: "Stable Economy",
    description:
      "Poland has one of Europe's strongest and most resilient economies, providing a secure environment for business growth.",
  },
  {
    icon: <FaMapMarkedAlt size={32} />,
    title: "Strategic Location",
    description:
      "Located in the heart of Central Europe with excellent access to European Union markets.",
  },
  {
    icon: <FaUsers size={32} />,
    title: "Skilled Workforce",
    description:
      "Access highly educated professionals and a talented workforce across multiple industries.",
  },
  {
    icon: <FaEuroSign size={32} />,
    title: "Business Environment",
    description:
      "Competitive operating costs combined with a supportive investment climate attract businesses worldwide.",
  },
  {
    icon: <FaIndustry size={32} />,
    title: "Szczecin Advantage",
    description:
      "Excellent transport links, proximity to Germany and modern infrastructure make Szczecin an ideal business location.",
  },
  {
    icon: <FaHandshake size={32} />,
    title: "Long-Term Growth",
    description:
      "An excellent destination for companies seeking sustainable expansion and international opportunities.",
  },
];

function WhyPoland() {
  return (
    <section id="why-poland" className="py-24 bg-white">
      <div className="container-custom">

        {/* Heading */}

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary font-semibold uppercase tracking-wider">
            Why Poland
          </span>

          <h2 className="section-title mt-3">
            A Strategic Location for Business Success
          </h2>

          <p className="section-subtitle mt-6">
            Poland offers a stable and growing economy, strategic access to the
            European Union, a skilled workforce and an attractive business
            environment. Szczecin provides excellent connectivity, competitive
            operating costs and close proximity to Germany.
          </p>
        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-8 why-card transition duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl flex items-center justify-center icon-primary group-hover:bg-white">
                {reason.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold group-hover:text-white">
                {reason.title}
              </h3>

              <p className="mt-5 leading-8 text-slate-600 why-card-text">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Statistics */}

        <div className="mt-24 rounded-3xl bg-primary text-white p-12">
          <div className="grid md:grid-cols-4 gap-10 text-center">

            <div>
              <h3 className="text-5xl font-bold">EU</h3>
              <p className="mt-3 text-primary-light">
                Access to the European Union Market
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">Central</h3>
              <p className="mt-3 text-primary-light">
                Strategic European Location
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">SMEs</h3>
              <p className="mt-3 text-primary-light">
                Supporting Entrepreneurs & Businesses
              </p>
            </div>

            <div>
              <h3 className="text-5xl font-bold">100%</h3>
              <p className="mt-3 text-primary-light">
                Tailored Consultancy Services
              </p>
            </div>

          </div>
        </div>

        {/* CTA */}

        <div className="text-center mt-20">
          <h2 className="text-4xl font-bold text-slate-800">
            Ready to Grow Your Business?
          </h2>

          <p className="mt-6 text-slate-600 max-w-2xl mx-auto leading-8">
            Partner with Odrowita Doradztwo Biznesowe Sp. z o.o. for practical
            business advice, strategic consultancy and operational excellence
            that supports long-term success.
          </p>

          <a href="#contact" className="primary-btn mt-10 inline-block">
            Contact Us Today
          </a>
        </div>

      </div>
    </section>
  );
}

export default WhyPoland;