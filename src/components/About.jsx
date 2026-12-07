
import {
  Users,
  Mic2,
  Presentation,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const About = () => {

  const statistics = [
    {
      icon: Users,
      number: "1,500+",
      label: "Attendees",
    },
    {
      icon: Mic2,
      number: "10+",
      label: "Speakers and Leaders",
    },
    {
      icon: Presentation,
      number: "10",
      label: "Breakout Sessions",
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#030d10] text-[#fff9e9] py-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* LEFT CONTENT */}
          <div>

            <span className="text-[#c7e600] uppercase tracking-[4px] text-xs font-bold">
              About NortheHub Summit
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mt-6">

              Innovation.

              <br />

              Collaboration.

              <br />

              Entrepreneurship.

            </h2>

            <p className="text-gray-300 leading-8 mt-7 max-w-xl">
              Our flagship event brings together entrepreneurs,
              innovators, investors, enablers and student leaders
              to share knowledge, tools, and network.
            </p>

            {/* STATISTICS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-12">

              {statistics.map((stat) => {

                const Icon = stat.icon;

                return (

                  <div key={stat.label}>

                    <Icon
                      className="text-[#c7e600] mb-4"
                      size={26}
                    />

                    <h3 className="text-3xl font-black text-white">
                      {stat.number}
                    </h3>

                    <p className="text-sm text-gray-400 mt-2">
                      {stat.label}
                    </p>

                  </div>

                );

              })}

            </div>

            {/* LINK */}
            <a
              href="#speakers"
              className="inline-flex items-center gap-3 mt-10 text-[#c7e600] font-bold hover:gap-5 transition-all"
            >

              Meet Our Speakers

              <ArrowUpRight size={18} />

            </a>

          </div>

          {/* RIGHT CONTENT */}
          <div>

            {/* IMAGE */}
            <div className="rounded-2xl overflow-hidden h-[270px] sm:h-[350px]">

              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
                alt="Modern architectural building"
                className="w-full h-full object-cover"
              />

            </div>

            {/* VENUE CARD */}
            <div className="mt-6 bg-[#0c2228] border border-white/10 rounded-xl p-6">

              <div className="flex items-center gap-3 mb-3">

                <div className="w-10 h-10 rounded-full bg-[#c7e600] flex items-center justify-center text-[#071316]">

                  <MapPin size={20} />

                </div>

                <span className="font-bold text-lg">
                  Meet Us At
                </span>

              </div>

              <h3 className="text-xl font-bold">
                Centre of Excellence
              </h3>

              <p className="text-gray-400 mt-2 leading-7">
                A.B.U-C.B.N Centre of Excellence,
                A.B.U Business School, Zaria.
              </p>

              <p className="text-[#c7e600] mt-4 text-sm font-bold">
                AUG 23rd-24th, 2024
              </p>

              {/* BOTTOM INFORMATION */}
              <div className="border-t border-white/10 mt-5 pt-5 flex items-center justify-between">

                <span className="text-gray-400 text-sm">
                  Event attendance interest
                </span>

                <span className="text-white font-bold">
                  500+ going
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;
