
import { ArrowUpRight } from "lucide-react";

const Sponsors = () => {

  const sponsors = [
    "Sponsor Logo 01",
    "Sponsor Logo 02",
    "Sponsor Logo 03",
    "Sponsor Logo 04",
    "Sponsor Logo 05",
  ];

  return (
    <section
      id="sponsors"
      className="bg-[#030d10] text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* SECTION HEADING */}
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-8">

          <div>

            <span className="text-[#c7e600] uppercase tracking-[4px] text-xs font-bold">
              Our Sponsors
            </span>

            <h2 className="text-4xl sm:text-5xl font-black mt-5">

              Supporting Our

              <span className="block text-[#c7e600]">
                Vision and Mission.
              </span>

            </h2>

          </div>

          {/* SPONSOR BUTTON */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 bg-white text-[#071316] px-7 py-4 rounded-full font-bold hover:bg-[#c7e600] transition"
          >

            Become a Sponsor

            <ArrowUpRight size={18} />

          </a>

        </div>

        {/* DESCRIPTION */}
        <p className="text-gray-400 mt-8 max-w-3xl leading-8">

          We are proud to collaborate with esteemed organizations
          that share our vision for driving innovation and
          entrepreneurship in Northern Nigeria. Their support
          is crucial in making the NortheHub Summit a success.

        </p>

        {/* SPONSOR LOGOS */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-16">

          {sponsors.map((sponsor, index) => (

            <div
              key={index}
              className="h-28 bg-[#102127] border border-white/10 rounded-xl flex items-center justify-center hover:border-[#c7e600] transition"
            >

              <span className="text-white/60 font-black text-sm tracking-widest text-center px-3">

                {sponsor}

              </span>

            </div>

          ))}

        </div>

        {/* BOTTOM CONTENT */}
        <div className="mt-16 text-center">

          <h3 className="text-2xl sm:text-3xl font-black">

            Let's build something impactful together.

          </h3>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-[#c7e600] mt-6 font-bold hover:gap-5 transition-all"
          >

            Partner With Us

            <ArrowUpRight size={18} />

          </a>

        </div>

      </div>

    </section>
  );
};

export default Sponsors;
