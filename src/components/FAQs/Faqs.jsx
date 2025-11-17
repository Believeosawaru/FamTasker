import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    question: "How does this app work?",
    answer: "Our app simplifies your daily tasks by tracking progress and sending reminders automatically."
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! You can try all features free for 14 days with no credit card required."
  },
  {
    question: "Can I share my account with family?",
    answer: "Absolutely! You can add up to 5 family members to your account at no extra cost."
  },
  {
    question: "What platforms is the app available on?",
    answer: "The app is available on iOS, Android, and via any modern web browser."
  },
  {
    question: "How do I cancel my subscription?",
    answer: "You can cancel anytime through your account settings, and you will retain access until the end of your billing period."
  }
];


const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-2xl mx-auto mt-15 md:mx-20 md:max-w-6xl">
        <h3 className="text-center text-secondary font-bold text-2xl md:text-3xl mb-3 marriweather">Frequently Asked <span className="text-primary">Questions</span></h3>

      {faqs.map((faq, index) => (
        <div key={index} className="border-b border-black py-4">
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            <h4 className="text-lg font-normal text-black px-8 work-sans">{faq.question}</h4>

            <span className="text-primary border rounded-full border-primary p-1">
              {openIndex === index ? <FiMinus size={20} /> : <FiPlus size={20} />}
            </span>
          </div>

          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              openIndex === index ? "max-h-40 mt-2" : "max-h-0"
            }`}
          >
            <p className="text-black px-10 work-sans font-light">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQ;
