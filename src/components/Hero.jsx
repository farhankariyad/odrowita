function Hero() {
  return (
    <section
      id="home"
      className="pt-32 pb-24 bg-gradient-to-br from-slate-50 via-white to-slate-100"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}

          <div>
            <span className="inline-block px-4 py-2 rounded-full badge-primary font-semibold mb-6">
              Professional Business Consultancy
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-slate-900">
              Your Trusted
              <br />
              Business Consultancy
              <span className="text-primary"> Partner in Poland</span>
            </h1>

            <p className="mt-8 text-lg text-slate-600 leading-8">
              Odrowita Doradztwo Biznesowe Sp. z o.o. provides
              professional business consultancy, strategic advisory and
              operational support that helps businesses achieve sustainable
              growth and long-term success.
            </p>

            <p className="mt-6 text-slate-500 leading-8">
              Based in Szczecin, Poland, we work with entrepreneurs,
              SMEs and organizations by providing practical business advice,
              market insights, operational improvement and strategic consulting
              tailored to each client's unique goals.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#services" className="primary-btn">
                Explore Our Services
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Side */}

          <div>
            <div className="bg-white rounded-3xl shadow-2xl p-10">

              <div className="grid grid-cols-2 gap-6">

                <div className="rounded-xl p-6 card-primary">
                  <h3 className="text-4xl font-bold text-primary">
                    100%
                  </h3>

                  <p className="mt-2 text-slate-600">
                    Client-Focused Consultancy
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100 p-6">
                  <h3 className="text-4xl font-bold text-slate-800">
                    Strategy
                  </h3>

                  <p className="mt-2 text-slate-600">
                    Practical Business Solutions
                  </p>
                </div>

                <div className="rounded-xl bg-slate-100 p-6">
                  <h3 className="text-4xl font-bold text-slate-800">
                    Growth
                  </h3>

                  <p className="mt-2 text-slate-600">
                    Sustainable Business Development
                  </p>
                </div>

                <div className="rounded-xl p-6 card-primary">
                  <h3 className="text-4xl font-bold text-primary">
                    Poland
                  </h3>

                  <p className="mt-2 text-slate-600">
                    Strategic European Location
                  </p>
                </div>

              </div>

              <div className="mt-8 border-t pt-8">
                <h3 className="font-bold text-xl text-slate-800">
                  Building Long-Term Partnerships
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  We believe successful businesses are built on informed
                  decisions, operational excellence and trusted advisory
                  relationships that create measurable value.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;