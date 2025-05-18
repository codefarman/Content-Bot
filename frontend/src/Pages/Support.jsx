import React, { useState } from 'react';

const faqs = [
  {
    question: "How can I reset my password?",
    answer:
      "To reset your password, click on the 'Forgot Password' link on the login page and follow the instructions sent to your email.",
  },
  {
    question: "Where can I view my billing history?",
    answer:
      "You can view your billing history in your account dashboard under the 'Billing' section.",
  },
  {
    question: "How do I contact technical support?",
    answer:
      "You can contact technical support via the contact form below or by emailing support@example.com.",
  },
  {
    question: "What is your refund policy?",
    answer:
      "We offer a 30-day money-back guarantee on all plans. Please contact support for refund requests.",
  },
  {
    question: "Can I upgrade my plan later?",
    answer:
      "Yes, you can upgrade your plan anytime from your account settings without any downtime.",
  },
];

const supportCategories = [
  { name: "Billing", icon: "fas fa-credit-card" },
  { name: "Technical Issue", icon: "fas fa-cogs" },
  { name: "Feedback", icon: "fas fa-comment-dots" },
  { name: "General", icon: "fas fa-info-circle" },
];

const quickLinks = [
  { name: "Contact", href: "#" },
  { name: "Terms", href: "#" },
  { name: "Privacy", href: "#" },
  { name: "Troubleshooting", href: "#" },
];

const Sidebar = () => (
  <aside className="sidebar fixed left-0 top-25 h-full w-48 rounded-r-lg p-6 space-y-6 sidebar-scrollbar bg-black z-30">
    <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2 text-white">
      Quick Links
    </h2>
    <nav className="flex flex-col r space-y-4">
      {quickLinks.map((link, i) => (
        <a
          key={i}
          href={link.href}
          className="text-gray-300 rounded-3xl p-2 hover-glow-white "
          tabIndex={0}
        >
          {link.name}
        </a>
      ))}
    </nav>
  </aside>
);

const AccordionItem = ({ faq, isOpen, onClick }) => (
  <div className="border border-gray-800 rounded-lg overflow-hidden">
    <button
      onClick={onClick}
      className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none focus:ring-2 focus:ring-white"
      aria-expanded={isOpen}
    >
      <span className="text-lg font-semibold">{faq.question}</span>
      <i
        className={`fas fa-chevron-${isOpen ? "up" : "down"} text-white transition-transform duration-300`}
      ></i>
    </button>
    <div
      className="accordion-content px-6 text-gray-300"
      style={{ maxHeight: isOpen ? "1000px" : "0px" }}
    >
      <p className="pb-4">{faq.answer}</p>
    </div>
  </div>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full max-w-4xl mx-auto mb-16 px-4">
      <h2 className="text-3xl font-bold mb-8 text-center text-white">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            faq={faq}
            isOpen={openIndex === i}
            onClick={() => toggleIndex(i)}
          />
        ))}
      </div>
    </section>
  );
};

const SupportCategoryCard = ({ category }) => (
  <button
    type="button"
    className="flex flex-col items-center justify-center p-6 border border-gray-700 rounded-xl shadow-md bg-black cursor-pointer text-white hover-glow-white transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-white"
    aria-label={`Support category: ${category.name}`}
    tabIndex={0}
  >
    <i className={`${category.icon} text-4xl mb-3`}></i>
    <span className="text-lg font-semibold">{category.name}</span>
  </button>
);

const SupportCategories = () => (
  <section className="w-full max-w-5xl mx-auto mb-16 px-4">
    <h2 className="text-3xl font-bold mb-8 text-center text-white">
      Support Categories
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {supportCategories.map((cat, i) => (
        <SupportCategoryCard key={i} category={cat} />
      ))}
    </div>
  </section>
);

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const subjects = ["Billing", "Technical Issue", "Feedback", "General Inquiry"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted! (This is a demo, no actual submission.)");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="w-full max-w-3xl mx-auto mb-16 px-4">
      <h2 className="text-3xl font-bold mb-8 text-center text-white">
        Contact Us
      </h2>
      <div
        className="flex flex-col space-y-6 bg-black p-8 rounded-xl shadow-lg border border-gray-700"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-6 sm:space-y-0">
          <div className="flex-1">
            <label
              htmlFor="name"
              className="block mb-2 font-semibold text-gray-300"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full rounded-md bg-black border border-gray-700 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="Your name"
            />
          </div>
          <div className="flex-1">
            <label
              htmlFor="email"
              className="block mb-2 font-semibold text-gray-300"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full rounded-md bg-black border border-gray-700 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              placeholder="you@example.com"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="subject"
            className="block mb-2 font-semibold text-gray-300"
          >
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full rounded-md bg-black border border-gray-700 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
          >
            <option value="" disabled>
              Select a subject
            </option>
            {subjects.map((subj, i) => (
              <option key={i} value={subj}>
                {subj}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="message"
            className="block mb-2 font-semibold text-gray-300"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full rounded-md bg-black border border-gray-700 px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white resize-none"
            placeholder="Write your message here..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="self-center px-10 py-3 rounded-lg border border-white text-gray-300 font-semibold bg-transparent hover:text-white transition-shadow duration-300 hover:shadow-[0_0_10px_2px_white]"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </div>
    </section>
  );
};

const Hero = () => (
  <section className="w-full max-w-4xl mx-auto text-center mb-16 mt-17 px-4">
    <h1 className="text-6xl font-extrabold mb-4">Need Help?</h1>
    <p className="text-gray-300 text-xl">We're here to support you 24/7.</p>
  </section>
);

const Support = () => (
  <>
    <style>
      {`
        /* White neon glow shadows */
        .glow-white {
          box-shadow: 0 0 4px #fff, 0 0 8px #fff, 0 0 12px #fff;
        }
        /* Hover glow for cards/buttons - white */
        .hover-glow-white:hover {
          box-shadow: 0 0 8px #fff, 0 0 16px #fff, 0 0 24px #fff;
          transition: box-shadow 0.3s ease;
        }
        /* Submit button glow - reduced and only on hover */
        .btn-glow-white {
          transition: box-shadow 0.3s ease;
        }
        .btn-glow-white:hover {
          box-shadow: 0 0 8px #fff, 0 0 16px #fff, 0 0 24px #fff;
        }
        /* Sidebar background and hover */
        .sidebar a {
          transition: color 0.3s ease, text-shadow 0.3s ease;
        }
        .sidebar a:hover,
        .sidebar a:focus {
          color: #fff;
          text-shadow: 0 0 6px #fff, 0 0 12px #fff;
          outline: none;
        }
        /* Accordion transition */
        .accordion-content {
          transition: max-height 0.3s ease;
          overflow: hidden;
        }
        /* Scrollbar for sidebar */
        .sidebar-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .sidebar-scrollbar::-webkit-scrollbar-thumb {
          background-color: #fff;
          border-radius: 3px;
        }
        .sidebar-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        /* Focus ring for keyboard navigation */
        a:focus,
        button:focus,
        input:focus,
        select:focus,
        textarea:focus {
          outline: 2px solid #fff;
          outline-offset: 2px;
        }
      `}
    </style>
    <Sidebar />
    <div className="bg-black min-h-screen text-white flex flex-col md:ml-48 md:items-start md:justify-center md:space-x-8 px-6 py-12">
      <main className="flex-1 max-w-5xl w-full">
        <Hero />
        <SupportCategories />
        <FAQSection />
        <ContactForm />
      </main>
    </div>
  </>
);

export default Support;