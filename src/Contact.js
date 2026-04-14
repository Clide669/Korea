import { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert('Please fill out all fields.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section className="bg-white shadow-md rounded-xl p-6 mb-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl dark:bg-gray-800">
      <h2 className="text-2xl font-bold text-blue-600 mb-3 dark:text-blue-400">
        Contact
      </h2>

      {submitted ? (
        <p className="text-green-600 font-medium dark:text-green-400">
          Thank you! Your message has been submitted.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-3 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-3 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg p-3 h-32 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 hover:scale-105 transition duration-300"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  );
}

export default Contact;