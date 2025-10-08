import React, { useState, useRef, useEffect } from "react";

const ContactFormSection = () => {
  // State for form data and submission status
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    // ACTION REQUIRED: REPLACE 'YOUR_PUBLIC_SITE_KEY_HERE' with your actual key
    const RECAPTCHA_PUBLIC_KEY = "6LfnROMrAAAAACM1iUydpSSnfhctBp9SgbkIC6X9";

    let recaptchaToken;
    try {
      if (typeof grecaptcha !== "undefined" && grecaptcha.enterprise) {
        recaptchaToken = await grecaptcha.enterprise.execute(
          RECAPTCHA_PUBLIC_KEY,
          { action: "contact_form_submit" }
        );
      } else if (typeof grecaptcha !== "undefined" && grecaptcha.execute) {
        recaptchaToken = await grecaptcha.execute(RECAPTCHA_PUBLIC_KEY, {
          action: "contact_form_submit",
        });
      } else {
        console.warn("reCAPTCHA is not loaded. Skipping token verification.");
        recaptchaToken = "mock_token_for_dev";
      }
    } catch (error) {
      console.error("reCAPTCHA execution failed:", error);
      setStatus("Submission failed: reCAPTCHA error.");
      return;
    }

    const payload = {
      ...formData,
      recaptchaToken: recaptchaToken,
    };

    // ACTION REQUIRED: REPLACE THIS URL with the HTTPS Trigger URL from your deployed Cloud Run service!
    const CLOUD_FUNCTION_URL =
      "https://contact-form-handler-719335947565.europe-west1.run.app";

    try {
      const response = await fetch(CLOUD_FUNCTION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus("Message sent successfully! We will be in touch shortly.");
        setFormData({ name: "", email: "", phone: "", message: "" }); // Clear form
      } else {
        const errorData = await response.json();
        setStatus(`Submission failed: ${errorData.message || "Server error."}`);
      }
    } catch (error) {
      console.error("Network or server error:", error);
      setStatus("Submission failed: Please check your connection.");
    }
  };

  return (
    <section className="relative w-full h-[700px] overflow-hidden">
      {/* 1. Background Image/Video Container */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/form_bg.jpg" // IMPORTANT: Update this path to your actual image!
          alt="Luxury yacht background for contact form"
          className="w-full h-full object-cover"
          onError={(e) => (e.target.src = "/images/form_bg.jpg")}
        />
        {/* Dark overlay for better form readability */}
        <div className="absolute inset-0 bg-black opacity-60"></div>
      </div>

      {/* 2. Contact Form Overlay */}
      <div className="relative z-10 flex items-center justify-center h-full p-4 md:p-8">
        {/* FORM CONTAINER: Transparent, no blur/shadow */}
        <div className="w-full max-w-lg bg-transparent p-6 sm:p-10 rounded-xl">
          <h2 className="text-4xl font-extrabold text-white mb-6 text-center">
            CONTACT
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name Field (REQUIRED) */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 sr-only"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                // STYLES: border-white, bg-transparent, text-white
                className="w-full px-4 py-3 border border-white bg-transparent text-white placeholder-white rounded-full transition duration-150"
              />
            </div>

            {/* Email Field (REQUIRED) */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 sr-only"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full px-4 py-3 border border-white bg-transparent text-white placeholder-white rounded-full transition duration-150"
              />
            </div>

            {/* Phone Field (REQUIRED) */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700 sr-only"
              >
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="w-full px-4 py-3 border border-white bg-transparent text-white placeholder-white rounded-full transition duration-150"
              />
            </div>

            {/* Message Field (REQUIRED) */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 sr-only"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message or inquiry..."
                required
                rows="4"
                className="w-full px-4 py-3 border border-white bg-transparent text-white placeholder-white rounded-2xl transition duration-150 resize-none"
              ></textarea>
            </div>

            {/* ReCAPTCHA Note */}
            <p className="text-xs text-white text-center">
              This site is protected by reCAPTCHA <br></br>and the Google
              Privacy Policy and Terms of Service apply.
            </p>

            {/* Status Message */}
            {status && (
              <p className="text-center font-medium text-sm pt-2 text-white">
                {status}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex justify-center cursor-pointer py-3 px-4 border border-transparent rounded-full shadow-md text-base font-medium text-white bg-black hover:bg-white hover:text-[#02132d] transition duration-300 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-offset-2 "
              disabled={status === "Submitting..."}
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactFormSection;
