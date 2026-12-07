
import { Linkedin, ArrowUpRight } from "lucide-react";

const Organizers = () => {
  return (
    <section className="bg-[#fff9e9] py-24">

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT SIDE - INTRODUCTION */}
          <div>

            <span className="text-[#00738a] uppercase text-xs tracking-[4px] font-bold">
              Meet The Organizers
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl text-[#071316] font-black mt-5 leading-tight">

              Meet the

              <span className="block text-[#00738a]">
                People Behind It.
              </span>

            </h2>

            <p className="text-gray-600 leading-8 mt-7 max-w-lg">
              Get to know the passionate individuals behind
              NortheHub Summit. Our team is committed to
              fostering innovation and entrepreneurship
              in Northern Nigeria.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 font-bold text-[#00738a] hover:gap-4 transition-all"
            >

              Get in Touch

              <ArrowUpRight size={18} />

            </a>

          </div>

          {/* RIGHT SIDE - ORGANIZER PROFILE */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5">

            {/* ORGANIZER IMAGE */}
            <div className="h-[350px] bg-gradient-to-br from-[#b6c9bd] to-[#526f66] flex items-center justify-center">

              <span className="text-white text-7xl font-black">
                GZ
              </span>

            </div>

            {/* PROFILE INFORMATION */}
            <div className="p-7 sm:p-9">

              <div className="flex items-center justify-between gap-4">

                <div>

                  <h3 className="text-2xl font-black text-[#071316]">
                    Gbenga Zacchaeus
                  </h3>

                  <p className="text-[#00738a] font-semibold mt-2">
                    Product Designer
                  </p>

                </div>

                {/* LINKEDIN BUTTON */}
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Visit LinkedIn"
                  className="w-11 h-11 rounded-full bg-[#e8f3f4] flex items-center justify-center text-[#00738a] hover:bg-[#00738a] hover:text-white transition"
                >

                  <Linkedin size={20} />

                </a>

              </div>

              {/* BIOGRAPHY */}
              <p className="mt-6 text-gray-600 leading-8">

                Gbenga Zacchaeus is a visionary entrepreneur
                with over 15 years of experience in the tech
                industry. He founded NortheHub to drive
                economic growth and create opportunities
                for startups in Northern Nigeria.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Organizers;
