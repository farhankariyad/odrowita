import {
  FaChartLine,
  FaSearch,
  FaCogs,
  FaBriefcase,
  FaProjectDiagram,
  FaGlobeEurope,
} from "react-icons/fa";

const services = [
  {
    icon: <FaChartLine size={34} />,
    title: "Business Strategy Consulting",
    description:
      "Develop practical business strategies that support sustainable growth, competitiveness and long-term success.",
  },
  {
    icon: <FaSearch size={34} />,
    title: "Market Analysis & Research",
    description:
      "Gain valuable market insights through comprehensive research, competitor analysis and industry evaluation.",
  },
  {
    icon: <FaCogs size={34} />,
    title: "Business Process Improvement",
    description:
      "Improve operational efficiency by streamlining workflows and implementing practical process improvements.",
  },
  {
    icon: <FaBriefcase size={34} />,
    title: "Business Advisory Services",
    description:
      "Receive reliable guidance for informed business decisions, organisational development and strategic planning.",
  },
  {
    icon: <FaProjectDiagram size={34} />,
    title: "Operational Consulting",
    description:
      "Enhance day-to-day operations through structured planning, optimisation and performance improvements.",
  },
  {
    icon: <FaGlobeEurope size={34} />,
    title: "International Business Consulting",
    description:
      "Support international expansion and cross-border business opportunities with practical consultancy services.",
  },
];

function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container-custom">

        <div className="text-center max-w-3xl mx-auto">
          <span className="text-primary font-semibold uppercase tracking-wider">
            Services
          </span>

          <h2 className="section-title mt-3">
            Professional Consultancy Services
          </h2>

          <p className="section-subtitle mt-6">
            Every engagement is tailored to each client's objectives,
            delivering practical recommendations, measurable value and
            sustainable business solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-8 border border-slate-200 hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >

              <div className="w-16 h-16 rounded-xl flex items-center justify-center icon-primary">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-800">
                {service.title}
              </h3>

              <p className="mt-5 text-slate-600 leading-8">
                {service.description}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Services;