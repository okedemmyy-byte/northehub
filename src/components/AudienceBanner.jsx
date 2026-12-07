
import { ArrowUpRight, Check } from "lucide-react";

const AudienceBanner = () => {

  const audience = [
    "Aspiring Entrepreneurs",
    "Passionate Innovators",
    "Experienced Founders",
    "Entrepreneurship Enthusiasts",
    "Tech Enthusiasts",
  ];

  return (
    <section className="bg-[#00677b] py-12">

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="grid lg:grid-cols-2 rounded-2xl overflow-hidden bg-[#c7e600]">

          {/* LEFT SIDE - IMAGE */}
          <div className="h-[280px] lg:h-[350px]">

            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
              alt="Entrepreneurs collaborating together"
              className="w-full h-full object-cover"
            />

          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className="p-8 sm:p-12 flex flex-col justify-center">

            <span className="text-xs font-black tracking-[4px] uppercase text-[#071316]/60">
              NortheHub Summit Is For Everyone
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-[#071316] mt-5 mb-7">
              Who Should Attend?
            </h2>

            {/* AUDIENCE LIST */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

              {audience.map((person) => (

                <div
                  key={person}
                  className="flex items-center gap-3"
                >

                  <div className="w-7 h-7 rounded-full bg-[#00738a] flex items-center justify-center shrink-0">

                    <Check
                      size={15}
                      className="text-white"
                    />

                  </div>

                  <span className="font-bold text-[#071316]">
                    {person}
                  </span>

                </div>

              ))}

            </div>

            {/* BUTTON */}
            <a
              href="#register"
              className="inline-flex items-center gap-2 mt-9 font-black text-[#071316] hover:gap-4 transition-all"
            >

              Join the Community

              <ArrowUpRight size={19} />

            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AudienceBanner;
