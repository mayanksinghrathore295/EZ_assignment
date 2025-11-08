import React, { useState } from "react";
import axios from "axios";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [resultMessage, setResultMessage] = useState("");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit phone number";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    if (name === "phone" && /[^0-9]/.test(value)) return;

    setForm((s) => ({ ...s, [name]: value }));
    setErrors((s) => ({ ...s, [name]: undefined }));
    setResultMessage("");
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    ev.stopPropagation();

    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      document.activeElement.blur();
      return;
    }

    setLoading(true);
    setResultMessage("");

    try {
      const resp = await axios.post("https://vernanbackend.ezlab.in/api/contact-us/", form, {
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });

      if (resp.status >= 200 && resp.status < 300) {
        setResultMessage("Form Submitted");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setResultMessage("Submission failed");
      }
    } catch (err) {
      console.error(err);
      setResultMessage("Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-col items-center px-4 sm:px-6 md:px-0 w-full">
        <div className="text-center mb-6 sm:mb-8 md:mb-10">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-serif mb-2 sm:mb-3 md:mb-4">
            Join the Story
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-gray-600">
            Ready to bring your vision to life? Let’s talk.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 w-full max-w-md sm:max-w-lg md:max-w-md" noValidate>
          <div>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name*"
              className={`w-full px-3 py-2 rounded-sm border ${
                errors.name ? "border-red-500" : "border-gray-200"
              } bg-white text-sm sm:text-base`}
              aria-label="Your name"
            />
            {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
          </div>

          <div>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email*"
              className={`w-full px-3 py-2 rounded-sm border ${
                errors.email ? "border-red-500" : "border-gray-200"
              } bg-white text-sm sm:text-base`}
              type="email"
              aria-label="Your email"
            />
            {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
          </div>

          <div>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone*"
              className={`w-full px-3 py-2 rounded-sm border ${
                errors.phone ? "border-red-500" : "border-gray-200"
              } bg-white text-sm sm:text-base`}
              aria-label="Phone"
              type="tel"
              maxLength="10"
            />
            {errors.phone && <div className="text-red-500 text-xs mt-1">{errors.phone}</div>}
          </div>

          <div>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your message*"
              rows="5"
              className={`w-full px-3 py-2 rounded-sm border ${
                errors.message ? "border-red-500" : "border-gray-200"
              } bg-white text-sm sm:text-base`}
              aria-label="Your message"
            />
            {errors.message && <div className="text-red-500 text-xs mt-1">{errors.message}</div>}
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#D65B3A] hover:bg-[#c24e33] text-white px-6 py-2 sm:px-8 sm:py-3 md:px-10 md:py-3 rounded-full shadow-md transition disabled:opacity-60 text-sm sm:text-base"
              aria-busy={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>

          <div className="text-center text-[#D65B3A] font-semibold mt-4 text-sm sm:text-base">
            vernita@varnanfilms.co.in &nbsp; | &nbsp; +91 98736 84567
          </div>

          {resultMessage && (
            <div
              className={`text-center mt-2 ${
                resultMessage === "Form Submitted" ? "text-green-600" : "text-red-600"
              } text-sm sm:text-base`}
            >
              {resultMessage}
            </div>
          )}
        </form>
      </div>
    </>
  );
}
