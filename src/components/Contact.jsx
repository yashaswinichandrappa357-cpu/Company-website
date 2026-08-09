import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSf6slt9qd7ku4jzWn6GXlk_i1RC1zylEQPAsE5i03TSUQnbAQ/formResponse';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = new FormData();

    formData.append(
      'entry.950231752',
      form.elements.name.value
    );

    formData.append(
      'entry.1664303878',
      form.elements.email.value
    );

    formData.append(
      'entry.885104602',
      form.elements.phone.value
    );

    formData.append(
      'entry.1233728004',
      form.elements.message.value
    );

    try {
      setIsSubmitting(true);

      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: formData,
      });

      setIsSubmitted(true);
      form.reset();

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Form submission failed:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-luxury-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="w-full lg:w-5/12"
          >
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-luxury-white mb-12 leading-tight">
              Let's create <br className="hidden sm:block" /> together.
            </h2>

            <div className="space-y-8 font-sans text-xs tracking-[0.15em] uppercase text-luxury-white">

              {/* Email */}
              <div>
                <span className="block text-luxury-gold mb-2 text-[10px]">
                  Email
                </span>

                <a
                  href="mailto:yashaswinichandrappa357@gmail.com"
                  className="hover:text-luxury-gold transition-colors"
                >
                  yashaswinichandrappa357@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div>
                <span className="block text-luxury-gold mb-2 text-[10px]">
                  Phone
                </span>

                <a
                  href="tel:+919876543210"
                  className="hover:text-luxury-gold transition-colors"
                >
                  +91 98765 43210
                </a>
              </div>

              {/* Studio */}
              <div>
                <span className="block text-luxury-gold mb-2 text-[10px]">
                  Studio
                </span>

                <p>
                  No 48, 3rd cross, Poojari Layout 3rd Cross Rd,
                  <br />
                  RMV 2nd Stage, Ashwath Nagar, R.M.V. 2nd Stage,
                  <br />
                  Bengaluru, Karnataka 560094
                </p>
              </div>

              {/* Social */}
              <div>
                <span className="block text-luxury-gold mb-4 text-[10px]">
                  Social
                </span>

                <div className="flex gap-6">

                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/label_yaashaswini_chaandrappa?igsh=OXhpbzhzZzY0bDgz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-luxury-grey hover:text-luxury-white transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        width="20"
                        height="20"
                        x="2"
                        y="2"
                        rx="5"
                      />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line
                        x1="17.5"
                        x2="17.51"
                        y1="6.5"
                        y2="6.5"
                      />
                    </svg>
                  </a>

                  {/* Facebook */}
                  <a
                    href="#!"
                    className="text-luxury-grey hover:text-luxury-white transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>

                  {/* Twitter */}
                  <a
                    href="#!"
                    className="text-luxury-grey hover:text-luxury-white transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  </a>

                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            className="w-full lg:w-7/12"
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col space-y-12"
            >

              {/* Name */}
              <div className="relative border-b border-luxury-border">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder=" "
                  className="w-full bg-transparent border-none py-4 text-luxury-white font-sans text-sm focus:outline-none focus:ring-0 peer placeholder-transparent"
                  required
                />

                <label
                  htmlFor="name"
                  className="absolute left-0 top-4 text-luxury-grey text-xs uppercase tracking-widest font-sans transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-[10px]"
                >
                  Your Name
                </label>
              </div>

              {/* Email */}
              <div className="relative border-b border-luxury-border">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder=" "
                  className="w-full bg-transparent border-none py-4 text-luxury-white font-sans text-sm focus:outline-none focus:ring-0 peer placeholder-transparent"
                  required
                />

                <label
                  htmlFor="email"
                  className="absolute left-0 top-4 text-luxury-grey text-xs uppercase tracking-widest font-sans transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-[10px]"
                >
                  Email Address
                </label>
              </div>

              {/* Phone */}
              <div className="relative border-b border-luxury-border">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder=" "
                  className="w-full bg-transparent border-none py-4 text-luxury-white font-sans text-sm focus:outline-none focus:ring-0 peer placeholder-transparent"
                />

                <label
                  htmlFor="phone"
                  className="absolute left-0 top-4 text-luxury-grey text-xs uppercase tracking-widest font-sans transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-[10px]"
                >
                  Phone Number (Optional)
                </label>
              </div>

              {/* Message */}
              <div className="relative border-b border-luxury-border">
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder=" "
                  className="w-full bg-transparent border-none py-4 text-luxury-white font-sans text-sm focus:outline-none focus:ring-0 peer resize-none placeholder-transparent"
                  required
                ></textarea>

                <label
                  htmlFor="message"
                  className="absolute left-0 top-4 text-luxury-grey text-xs uppercase tracking-widest font-sans transition-all duration-300 peer-focus:-top-4 peer-focus:text-[10px] peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:text-[10px]"
                >
                  Message
                </label>
              </div>

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className="border border-luxury-gold px-12 py-5 font-sans text-[10px] tracking-[0.2em] uppercase text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-500 w-full sm:w-auto flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-luxury-gold"
                >
                  {isSubmitted ? (
                    <>
                      <CheckCircle2 size={16} />
                      Message Sent
                    </>
                  ) : isSubmitting ? (
                    'Sending...'
                  ) : (
                    'Submit Inquiry'
                  )}
                </button>
              </div>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;