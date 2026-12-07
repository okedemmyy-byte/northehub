
import {
  Lightbulb,
  Users,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const WhyAttend = () => {

  const reasons = [
    {
      title: "Empowerment",
      description:
        "We believe in the potential of every entrepreneur and student to drive change. Our summit is designed to empower them with the skills and confidence needed to turn their ideas into successful ventures.",

      button: "Become an Expert",

      image:
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",

      icon: Users,
    },

    {
      title: "Collaboration",
      description:
        "Inspired by global models, we emphasize collaboration among stakeholders – from startups and investors to policymakers and mentors. Together, we can create a robust and supportive ecosystem.",

      button: "Secure a Seat",

      image:
        "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=85",

      icon: Lightbulb,
    },

    {
      title: "Innovation",
      description:
        "Northern Nigeria is brimming with untapped potential. By showcasing regional talent and fostering innovation, we aim to put our region on the global map for technological and entrepreneurial excellence.",

      button: "Grab a Ticket",

      image:
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85",

      icon: Rocket,
    },
  ];

  return (
    <section className="bg-[#fff9e9] py-24">

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mb-16">

          <span className="text-[#00738a] uppercase font-bold text-xs tracking-[4px]">
            Innovation. Entrepreneurship. Startups. Development.
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#071316] mt-6 max-w-3xl">

            Why Attend?

            <span className="block text-[#00738a]">
              Let's build the future of North together.
            </span>

          </h2>

        </div>

        {/* FEATURE SECTIONS */}
        <div className="space-y-20">

          {reasons.map((reason, index) => {

            const Icon = reason.icon;

            return (

              <div
                key={reason.title}
                className={`grid lg:grid-cols-2 gap-10 items-center ${
                  index % 2 !== 0
                    ? "lg:[&>*:first-child]:order-2"
                    : ""
                }`}
              >

                {/* TEXT CONTENT */}
                <div className="py-5">

                  {/* ICON */}
                  <div className="w-14 h-14 rounded-xl bg-[#e8efb2] flex items-center justify-center mb-6">

                    <Icon
                      size={27}
                      className="text-[#00677b]"
                    />

                  </div>

                  {/* TITLE */}
                  <h3 className="text-3xl sm:text-4xl font-black text-[#071316]">

                    {reason.title}

                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-gray-600 leading-8 mt-5 max-w-xl">

                    {reason.description}

                  </p>

                  {/* BUTTON */}
                  <a
                    href="#register"
                    className="inline-flex items-center gap-2 text-[#00738a] font-bold mt-7 hover:gap-4 transition-all"
                  >

                    {reason.button}

                    <ArrowUpRight size={18} />

                  </a>

                </div>

                {/* IMAGE */}
                <div className="h-[280px] sm:h-[370px] rounded-2xl overflow-hidden">

                  <img
                    src={reason.image}
                    alt={`${reason.title} at NortheHub Summit`}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
};

export default WhyAttend;
