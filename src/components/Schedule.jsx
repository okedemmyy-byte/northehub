
import { Clock3, CalendarDays } from "lucide-react";

const Schedule = () => {

  const schedule = [
    "AI for Enterprise Teams",
    "Keynote Conversation",
    "Panel Discussion 1",
    "Panel Discussion 2",
    "Presentation Keynote",
    "Panel Discussion 3",
    "Breakout Session",
    "Games & Networking",
    "Pitch Competition",
    "Closing & Sales",
  ];

  return (
    <section
      id="schedule"
      className="bg-[#030d10] text-white py-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mb-12">

          <span className="text-[#c7e600] uppercase text-xs font-bold tracking-[4px]">
            Event Schedule
          </span>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-5">
            NortheHub Summit:
            <span className="block text-[#c7e600]">
              Ignite Your Potential
            </span>
          </h2>

        </div>

        {/* SCHEDULE TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[650px] border-collapse">

            {/* TABLE HEADER */}
            <thead>

              <tr className="border-b border-white/20 text-left">

                <th className="py-5 text-[#c7e600] text-sm uppercase tracking-wider">
                  Session Title
                </th>

                <th className="py-5 text-[#c7e600] text-sm uppercase tracking-wider">
                  Speakers
                </th>

                <th className="py-5 text-[#c7e600] text-sm uppercase tracking-wider">
                  Time
                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}
            <tbody>

              {schedule.map((session, index) => (

                <tr
                  key={session}
                  className="border-b border-white/10 hover:bg-white/5 transition"
                >

                  {/* SESSION TITLE */}
                  <td className="py-5 pr-4">

                    <div className="flex items-center gap-4">

                      <span className="w-8 h-8 shrink-0 rounded-full bg-[#102d34] text-[#c7e600] flex items-center justify-center text-xs font-bold">

                        {String(index + 1).padStart(2, "0")}

                      </span>

                      <span className="font-semibold">
                        {session}
                      </span>

                    </div>

                  </td>

                  {/* SPEAKER */}
                  <td className="py-5 text-gray-300 text-sm">
                    Cynthia E. Chisom
                  </td>

                  {/* TIME */}
                  <td className="py-5">

                    <span className="inline-flex items-center gap-2 bg-[#00677b] px-4 py-2 rounded-full text-xs font-bold">

                      <Clock3 size={13} />

                      26:08

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* BOTTOM INFORMATION */}
        <div className="mt-10 flex items-center gap-3 text-[#c7e600]">

          <CalendarDays size={20} />

          <span className="font-bold">
            Plan Your Summit Experience
          </span>

        </div>

      </div>

    </section>
  );
};

export default Schedule;
