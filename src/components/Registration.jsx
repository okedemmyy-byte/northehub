
import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const Registration = () => {
  const [submitted, setSubmitted] = useState(false);

  const inputClass =
    "w-full mt-2 px-4 py-4 rounded-xl bg-[#f4f2eb] border border-gray-200 outline-none focus:border-[#00738a] focus:ring-2 focus:ring-[#00738a]/10 transition text-[#071316]";

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section
      id="register"
      className="bg-[#00677b] py-20"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="bg-white rounded-2xl overflow-hidden grid lg:grid-cols-2 shadow-xl">

          {/* LEFT SIDE - REGISTRATION FORM */}
          <div className="p-7 sm:p-10 lg:p-12">

            <span className="text-[#00738a] uppercase tracking-[4px] text-xs font-bold">
              Register For FREE!!!
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-[#071316] mt-5 leading-tight">
              Secure Your Spot at NortheHub Summit
            </h2>

            <p className="text-gray-500 mt-5 leading-7">
              Don't miss out on Northern Nigeria's premier event
              for innovation and entrepreneurship. Join us to
              ignite your potential and transform your ideas
              into reality.
            </p>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="mt-9 space-y-5"
            >

              {/* NAME AND GENDER */}
              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label
                    htmlFor="fullName"
                    className="text-sm font-bold text-[#071316]"
                  >
                    Full Name
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="gender"
                    className="text-sm font-bold text-[#071316]"
                  >
                    Gender
                  </label>

                  <select
                    id="gender"
                    name="gender"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="" disabled>
                      Select Gender
                    </option>

                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="prefer-not-to-say">
                      Prefer not to say
                    </option>
                  </select>
                </div>

              </div>

              {/* EMAIL */}
              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-bold text-[#071316]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="example@email.com"
                  required
                  className={inputClass}
                />
              </div>

              {/* PHONE */}
              <div>
                <label
                  htmlFor="phone"
                  className="text-sm font-bold text-[#071316]"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="+234 000 000 0000"
                  required
                  className={inputClass}
                />
              </div>

              {/* AREA OF INTEREST */}
              <div>
                <label
                  htmlFor="interest"
                  className="text-sm font-bold text-[#071316]"
                >
                  Area of Interest
                </label>

                <select
                  id="interest"
                  name="interest"
                  defaultValue=""
                  required
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select your interest
                  </option>

                  <option value="entrepreneurship">
                    Entrepreneurship
                  </option>

                  <option value="technology">
                    Technology
                  </option>

                  <option value="investment">
                    Investment
                  </option>

                  <option value="innovation">
                    Innovation
                  </option>

                  <option value="startups">
                    Startups
                  </option>

                </select>
              </div>

              {/* SUCCESS MESSAGE */}
              {submitted && (
                <div className="bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3 text-sm">

                  <CheckCircle2 size={20} />

                  Demo submitted! No registration data has
                  been sent or stored.

                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full bg-[#00677b] text-white py-4 rounded-full font-bold flex justify-center items-center gap-3 hover:bg-[#004c5a] transition"
              >

                Grab a Ticket

                <ArrowUpRight size={19} />

              </button>

            </form>

          </div>

          {/* RIGHT SIDE - IMAGE */}
          <div className="relative min-h-[350px] lg:min-h-full">

            <img
              src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1100&q=85"
              alt="People attending a community event"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#030d10]/80 via-transparent to-transparent" />

            {/* IMAGE TEXT */}
            <div className="absolute bottom-8 left-8 right-8 text-white">

              <span className="text-[#c7e600] uppercase text-xs tracking-[3px] font-bold">
                Be Part of Something Bigger
              </span>

              <h3 className="text-3xl font-black mt-4">
                Connect. Learn. Innovate. Grow.
              </h3>

              <p className="text-white/80 mt-3 leading-7">
                Join the people building the next generation
                of Northern Nigeria's startup ecosystem.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Registration;
