import { useState } from "react";

const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "Most projects take between 2–6 weeks depending on scope, complexity, and feedback cycles."
  },
  {
    question: "What is your pricing?",
    answer:
      "Our pricing is project-based and tailored to your requirements. We provide a clear quote after understanding your goals."
  },
  {
    question: "Can I request revisions?",
    answer:
      "Yes. All projects include multiple revision rounds to ensure the final result aligns perfectly with your vision."
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Absolutely. We offer ongoing design, development, and maintenance support after project completion."
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-32 px-6">
      <h2 className="text-center text-3xl font-semibold mb-14 text-white">
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;

          return (
            <div
              key={i}
              className="glass rounded-xl overflow-hidden transition"
            >
              {/* QUESTION */}
              <button
                onClick={() => toggleFAQ(i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-sm font-medium text-white">
                  {faq.question}
                </span>

                <span
                  className={`text-green-400 text-xl transition-transform duration-300 ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                >
                  +
                </span>
              </button>

              {/* ANSWER */}
              <div
                className={`px-5 overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
