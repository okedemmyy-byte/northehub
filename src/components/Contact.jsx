
import { useState } from "react";

import {
  ChevronDown,
  ArrowUpRight,
  MessageCircle,
  Mail,
} from "lucide-react";

const Contact = () => {

  const [openFAQ, setOpenFAQ] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const inputClass =
    "w-full mt-2 p-4 rounded-xl bg-[#f3f1e9] border border-gray-200 outline-none focus:border-[#00738a] focus:ring-2 focus:ring-[#00738a]/10 transition";

  // FAQ ITEMS
  // Replace these placeholders with confirmed questions and answers.
  const faqs = [
    {
      question: "A question goes here",
      answer: "An answer goes here.",
    },
    {
      question: "A question goes here",
      answer: "An answer goes here.",
    },
    {
      question: "A question goes here",
      answer: "An answer goes here.",
    },
    {
      question: "A question goes here",
      answer: "An answer goes here.",
    },
  ];

  // FORM SUBMISSION
  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section
      id="contact"
      className="bg-[#fff9e9] py-24"
    >

      <div className="max-w-7xl mx-auto px-5 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-14">

          {/* LEFT SIDE - CONTACT FORM */}
          <div>

            <span className="text-[#00738a] uppercase font-bold text-xs tracking-[4px]">
              Contact Us
            </span>

            <h2 className="text-4xl sm:text-5xl font-black text-[#071316] mt-5">

              We'd Love to

              <span className="block text-[#00738a]">
                Hear From You.
              </span>

            </h2>

            <p className="text-gray-600 leading-8 mt-6">

              We're here to answer your questions, provide more
              information, and help you get involved with
              NortheHub. Reach out to us through the following
              channels.

            </p>

            {/* CONTACT OPTIONS */}
            <div className="flex flex-wrap gap-4 mt-8">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-[#dceff0] text-[#00738a] flex items-center justify-center">

                  <MessageCircle size={20} />

                </div>

                <span className="font-bold text-sm text-[#071316]">
                  Send a Message
                </span>

              </div>

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-[#dceff0] text-[#00738a] flex items-center justify-center">

                  <Mail size={20} />

                </div>

                <span className="font-bold text-sm text-[#071316]">
                  Get Information
                </span>

              </div>

            </div>

            {/* CONTACT FORM */}
            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-5"
            >

              {/* FULL NAME */}
              <div>

                <label
                  htmlFor="contactName"
                  className="text-sm font-bold text-[#071316]"
                >
                  Full Name
                </label>

                <input
                  id="contactName"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  required
                  className={inputClass}
                />

              </div>

              {/* EMAIL ADDRESS */}
              <div>

                <label
                  htmlFor="contactEmail"
                  className="text-sm font-bold text-[#071316]"
                >
                  Email Address
                </label>

                <input
                  id="contactEmail"
                  type="email"
                  name="email"
                  placeholder="yourname@email.com"
                  required
                  className={inputClass}
                />

              </div>

              {/* ASSISTANCE TYPE */}
              <div>

                <label
                  htmlFor="assistance"
                  className="text-sm font-bold text-[#071316]"
                >
                  How would you like us to assist you?
                </label>

                <select
                  id="assistance"
                  name="assistance"
                  defaultValue=""
                  required
                  className={inputClass}
                >

                  <option value="" disabled>
                    Select an option
                  </option>

                  <option value="general">
                    General Enquiry
                  </option>

                  <option value="sponsorship">
                    Sponsorship
                  </option>

                  <option value="volunteering">
                    Volunteering
                  </option>

                  <option value="speaking">
                    Become a Speaker
                  </option>

                  <option value="registration">
                    Registration
                  </option>

                </select>

              </div>

              {/* DESCRIPTION */}
              <div>

                <label
                  htmlFor="description"
                  className="text-sm font-bold text-[#071316]"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  rows="5"
                  placeholder="Enter a description..."
                  required
                  className={`${inputClass} resize-none`}
                />

              </div>

              {/* SUCCESS MESSAGE */}
              {submitted && (

                <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm">

                  Demo message submitted successfully.
                  No message has been sent or stored.

                </div>

              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#00677b] text-white px-10 py-4 rounded-full flex items-center justify-center gap-3 font-bold hover:bg-[#004b59] transition"
              >

                Send Message

                <ArrowUpRight size={18} />

              </button>

            </form>

          </div>

          {/* RIGHT SIDE - FAQ SECTION */}
          <div className="bg-[#00677b] rounded-2xl p-7 sm:p-10 text-white h-fit">

            <span className="text-[#c7e600] uppercase font-bold tracking-[4px] text-xs">
              Your Questions Answered
            </span>

            <h2 className="text-3xl sm:text-4xl font-black mt-5 mb-10">
              Frequently Asked Questions
            </h2>

            {/* FAQ ACCORDION */}
            <div className="space-y-3">

              {faqs.map((faq, index) => (

                <div
                  key={index}
                  className="border-b border-white/20"
                >

                  {/* FAQ QUESTION */}
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFAQ(
                        openFAQ === index ? null : index
                      )
                    }
                    aria-expanded={openFAQ === index}
                    className="w-full flex items-center justify-between gap-5 py-6 text-left"
                  >

                    <span className="font-bold text-base sm:text-lg">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={22}
                      className={`shrink-0 transition-transform ${
                        openFAQ === index ? "rotate-180" : ""
                      }`}
                    />

                  </button>

                  {/* FAQ ANSWER */}
                  {openFAQ === index && (

                    <p className="text-white/80 text-sm leading-7 pb-6">
                      {faq.answer}
                    </p>

                  )}

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;
