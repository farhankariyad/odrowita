import {
  FaFacebookF,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">

      <div className="container-custom py-16">

        <div className="grid lg:grid-cols-3 gap-12">

          {/* Company */}

          <div>

            <h2 className="text-2xl font-bold text-white">
              Odrowita Doradztwo
            </h2>

            <p className="mt-6 leading-8">
              Professional business consultancy delivering strategic
              advice, operational support and sustainable business
              growth across Poland and beyond.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4">

              <li>
                <a
                  href="#home"
                  className="hover-text-primary transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover-text-primary transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="hover-text-primary transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#why-poland"
                  className="hover-text-primary transition"
                >
                  Why Poland
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover-text-primary transition"
                >
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="mt-6 space-y-4">

              <p>Szczecin, Poland</p>

              <p>info@yourdomain.com</p>

              <p>+48 XXX XXX XXX</p>

            </div>

            <div className="flex gap-4 mt-8">

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-700 flex items-center justify-center transition"
                style={{ "--hover-color": "var(--primary)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "var(--primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "")
                }
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-full bg-slate-700 flex items-center justify-center transition"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "var(--primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "")
                }
              >
                <FaLinkedinIn />
              </a>

              <a
                href="mailto:info@yourdomain.com"
                className="w-11 h-11 rounded-full bg-slate-700 flex items-center justify-center transition"
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor = "var(--primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = "")
                }
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-slate-700">

        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-sm">
            © 2026 Odrowita Doradztwo Biznesowe Sp. z o.o.
            All Rights Reserved.
          </p>

          <p className="text-sm">
            Professional Business Consultancy |
            Szczecin, Poland
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;