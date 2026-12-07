
import { ArrowUpRight } from "lucide-react";

const Footer = () => {

  const quickLinks = [
    { name: "About", href: "#about" },
    { name: "Volunteer", href: "#contact" },
    { name: "Sponsor / Donate", href: "#sponsors" },
    { name: "Become a Speaker", href: "#contact" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <footer className="bg-[#030d10] text-white pt-20 pb-8">

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 pb-16">

          {/* BRAND SECTION */}
          <div>

            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >

              <div className="w-12 h-12 rounded-xl bg-[#00738a] flex items-center justify-center font-black text-2xl">
                N
              </div>

              <h2 className="text-2xl font-black">
                Northe<span className="text-[#c7e600]">Hub</span>
              </h2>

            </a>

            <p className="text-gray-400 leading-8 mt-7 max-w-sm">

              Empowering innovation, entrepreneurship,
              and sustainable growth across Northern Nigeria.

            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[#c7e600] font-bold mt-7 hover:gap-4 transition-all"
            >

              Reach Out

              <ArrowUpRight size={18} />

            </a>

          </div>

          {/* QUICK LINKS */}
          <div>

            <h3 className="text-xl font-black mb-7">
              Who We Are
            </h3>

            <ul className="space-y-5">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#c7e600] transition"
                  >

                    {link.name}

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* ABOUT SECTION */}
          <div>

            <h3 className="text-xl font-black mb-7">

              Empowering Innovation,

              <span className="block text-[#c7e600]">
                Driving Growth.
              </span>

            </h3>

            <p className="text-gray-400 leading-8">

              NortheHub is a center for innovation and
              entrepreneurship located in Zaria, Kaduna
              State, Nigeria. Our dynamic space is designed
              for startups, entrepreneurs, investors, and
              ecosystem enablers to collaborate, innovate,
              and thrive. We seek to catalyze the growth
              of the Northern Nigerian startup ecosystem.

            </p>

            {/* COMMUNITY BUTTON */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-[#c7e600] text-[#c7e600] px-6 py-3 rounded-full mt-7 hover:bg-[#c7e600] hover:text-[#071316] transition"
            >

              Join Our Community

              <ArrowUpRight size={17} />

            </a>

          </div>

        </div>

        {/* BOTTOM FOOTER */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-5 text-sm">

          <p className="text-gray-500 text-center">

            © Copyright. All Rights Reserved KND 2022

          </p>

          <p className="text-gray-500">

            Designed with ❤️ by the Developer Oluwademiliade Oke 

          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
