import React from "react";
import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-0">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start py-12">
          {/* Left text */}
          <div className="pt-8 lg:pt-20 mt-8 lg:mt-20">
            <div className="max-w-md text-base sm:text-sm md:text-base text-gray-800 leading-relaxed">
              <p>
                Whether you have an idea, a question, or simply want to
              </p>
              <p>
                explore how V can work together we’re just a
              </p>
              <p>message away.</p>
              <p>Let’s catch up over coffee.</p>
              <p className="font-medium text-base sm:text-sm md:text-base">
                Great stories always begin with a good conversation.
              </p>
            </div>
          </div>

          {/* Right contact form */}
          <div className="flex justify-center lg:justify-end px-2 sm:px-4">
            <div className="w-full max-w-lg">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
