
import { useEffect, useState } from "react";
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";
import { eventDetails, EVENT_DATE } from "../data/siteData";

const Hero = () => {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (!EVENT_DATE) return;

    const updateCountdown = () => {
      const difference = new Date(EVENT_DATE).getTime() - Date.now();

      if (difference <= 0) {
        setTimeLeft({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      setTimeLeft({
        days: String(Math.floor(difference / 86400000)).padStart(2, "0"),
        hours: String(Math.floor((difference / 3600000) % 24)).padStart(2, "0"),
        minutes: String(Math.floor((difference / 60000) % 60)).padStart(2, "0"),
        seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
      });
    };

    updateCountdown();

    const timer = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const countdown = timeLeft || {
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  };

  const countdownItems = [
    { value: countdown.days, label: "Days" },
    { value: countdown.hours, label: "Hours" },
    { value: countdown.minutes, label: "Mins" },
    { value: countdown.seconds, label: "Secs" },
  ];

  return (
    <section id="home" className="bg-[#fff9e9] pt-16 pb-12">

      <div className="max-w-7xl mx-auto px-5 lg:px-10 text-center">

        <span className="inline-block text-[#00738a] font-bold tracking-[5px] text-xs sm:text-sm uppercase mb-6">
          {eventDetails.name}
        </span>

        <h1 className="max-w-5xl mx-auto text-4xl sm:text-5xl lg:text-7xl font-black leading-[1.05] tracking-tight text-[#071316]">
          Empowering Northern
          <span className="block text-[#00738a]">
            Nigeria's Startup Ecosystem
          </span>
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mt-8 text-sm text-gray-700">

          <div className="flex items-center gap-2">
            <CalendarDays size={18} className="text-[#00738a]" />
            <span className="font-semibold">{eventDetails.date}</span>
          </div>

          <span className="hidden md:block text-gray-400">|</span>

          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-[#00738a]" />
            <span className="font-semibold">
              {eventDetails.venue}
            </span>
          </div>
        </div>

        {/* Countdown */}
        <div className="flex justify-center gap-3 sm:gap-5 mt-10">

          {countdownItems.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-black/10 rounded-xl p-4 sm:p-5 min-w-[70px] sm:min-w-[95px] shadow-sm"
            >
              <h3 className="text-2xl sm:text-4xl font-black text-[#00738a]">
                {item.value}
              </h3>

              <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider">
                {item.label}
              </p>
            </div>
          ))}

        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">

          <a
            href="#register"
            className="inline-flex items-center justify-center gap-2 bg-[#00677b] text-white px-8 py-4 rounded-full font-bold hover:bg-[#004d5c] transition"
          >
            Grab Your Ticket
            <ArrowUpRight size={18} />
          </a>

          <a
            href="#sponsors"
            className="inline-flex items-center justify-center gap-2 border border-[#00677b] text-[#00677b] px-8 py-4 rounded-full font-bold hover:bg-[#00677b] hover:text-white transition"
          >
            Become a Sponsor
          </a>

        </div>

      </div>

      {/* Hero Building Image */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 mt-14">

        <div className="h-[220px] sm:h-[330px] lg:h-[420px] rounded-2xl overflow-hidden border-4 border-white shadow-xl">

          <img
            src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=90"
            alt="University campus building"
            className="w-full h-full object-cover"
          />

        </div>

      </div>

    </section>
  );
};

export default Hero;
