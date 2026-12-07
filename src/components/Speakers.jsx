
import { Linkedin, ArrowUpRight } from "lucide-react";

const Speakers = () => {

  const speakers = [
    {
      name: "Cynthia E. Chisom",
      role: "VP of Spark Ventures Lab",
      category: "TECH",
      initials: "CC",
      background: "from-[#b6c9bd] to-[#526f66]",
    },
    {
      name: "Saadat Aliyu",
      role: "Founder, Shamrock Innovations",
      category: "TECH",
      initials: "SA",
      background: "from-[#d8bda9] to-[#98715e]",
    },
    {
      name: "Andrew A.",
      role: "Co-founder, Industries Nigeria",
      category: "TECH",
      initials: "AA",
      background: "from-[#9baec4] to-[#50677f]",
    },
  ];

  return (
    <section
      id="speakers"
      className="bg-[#fff9e9] py-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mb-14">

          <span className="text-[#00738a] text-xs uppercase tracking-[4px] font-bold">
            Meet The Speakers
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#071316] mt-5 max-w-3xl leading-tight">
            Here are some people making dreams come true in Northern Nigeria.
          </h2>

        </div>

        {/* SPEAKERS GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {speakers.map((speaker) => (

            <article
              key={speaker.name}
              className="group"
            >

              {/* SPEAKER IMAGE PLACEHOLDER */}
              <div
                className={`relative h-[360px] sm:h-[400px] overflow-hidden rounded-2xl bg-gradient-to-br ${speaker.background} flex items-center justify-center`}
              >

                {/* Decorative Background */}
                <div className="absolute w-64 h-64 rounded-full border border-white/20" />

                <div className="absolute w-48 h-48 rounded-full border border-white/20" />

                {/* Speaker Initials */}
                <span className="relative text-white text-7xl sm:text-8xl font-black tracking-widest opacity-90">
                  {speaker.initials}
                </span>

                {/* CATEGORY */}
                <div className="absolute top-5 left-5">

                  <span className="bg-[#c7e600] text-[#071316] rounded-full px-4 py-2 text-xs font-black tracking-wider">
                    {speaker.category}
                  </span>

                </div>

                {/* LINKEDIN ICON */}
                <a
                  href="#contact"
                  aria-label={`Contact about ${speaker.name}`}
                  className="absolute bottom-5 right-5 bg-white text-[#071316] rounded-full w-11 h-11 flex items-center justify-center hover:bg-[#c7e600] transition"
                >

                  <Linkedin size={20} />

                </a>

              </div>

              {/* SPEAKER INFORMATION */}
              <div className="pt-6">

                <div className="flex items-start justify-between gap-3">

                  <div>

                    <h3 className="text-2xl font-black text-[#071316]">
                      {speaker.name}
                    </h3>

                    <p className="text-gray-600 mt-2 leading-6">
                      {speaker.role}
                    </p>

                  </div>

                  <ArrowUpRight
                    size={21}
                    className="text-[#00738a] shrink-0 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                  />

                </div>

                {/* DECORATIVE LINE */}
                <div className="w-12 h-1 bg-[#00738a] mt-5 group-hover:w-24 transition-all duration-300" />

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Speakers;
