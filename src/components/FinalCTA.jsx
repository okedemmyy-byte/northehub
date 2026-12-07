
import { ArrowUpRight } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="bg-[#fff9e9] px-5 lg:px-10 pb-20">

      <div className="max-w-7xl mx-auto">

        <div className="bg-[#030d10] text-white rounded-2xl px-6 py-16 sm:px-12 sm:py-20 text-center">

          {/* SMALL HEADING */}
          <span className="text-[#c7e600] uppercase font-bold text-xs tracking-[4px]">
            Be Part of the Movement
          </span>

          {/* MAIN HEADING */}
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black mt-6 leading-tight">

            Join Us at NortheHub Summit

          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-400 max-w-2xl mx-auto leading-8 mt-6">

            Be a part of Northern Nigeria's premier event for
            innovation and entrepreneurship. Don't miss this
            opportunity to connect, learn, and grow.

          </p>

          {/* CALL TO ACTION BUTTON */}
          <a
            href="#register"
            className="inline-flex items-center justify-center gap-3 bg-[#c7e600] text-[#071316] px-8 py-4 rounded-full font-black mt-10 hover:bg-white transition"
          >

            Secure Your Spot Today!

            <ArrowUpRight size={19} />

          </a>

        </div>

      </div>

    </section>
  );
};

export default FinalCTA;
