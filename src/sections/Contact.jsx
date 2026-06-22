export default function Contact() {
    return (
      <section
        id="contact"
        className="py-32 px-6 bg-white"
      >
        <div className="max-w-7xl mx-auto">
  
          {/* Heading */}
  
          <div className="text-center mb-16">
  
            <p className="text-[var(--accent)] uppercase tracking-[4px] mb-4">
              Contact Us
            </p>
  
            <h2 className="text-5xl font-bold text-slate-900 mb-6">
              Need Assistance?
            </h2>
  
            <p className="max-w-3xl mx-auto text-slate-600 leading-8">
              For registration, abstract submission,
              accommodation, travel assistance and
              conference-related queries, feel free
              to reach out to us.
            </p>
  
          </div>
  
          {/* Contact Cards */}
  
          <div className="grid md:grid-cols-3 gap-8">
  
            {/* Email */}
  
            <a
              href="mailto:icngmnit@gmail.com"
              className="
                bg-white
                border border-slate-200
                shadow-sm
                rounded-[32px]
                p-10
                text-center
                hover:border-[var(--accent-line)]
                hover:-translate-y-2
                hover:shadow-md
                transition-all
              "
            >
              <div className="text-5xl mb-6">
                📧
              </div>
  
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                Email
              </h3>
  
              <p className="text-[var(--accent)] break-all">
                icngmnit@gmail.com
              </p>
            </a>
  
            {/* Phone 1 */}
  
            <a
              href="tel:+919524224802"
              className="
                bg-white
                border border-slate-200
                shadow-sm
                rounded-[32px]
                p-10
                text-center
                hover:border-[var(--accent-line)]
                hover:-translate-y-2
                hover:shadow-md
                transition-all
              "
            >
              <div className="text-5xl mb-6">
                📞
              </div>
  
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                Contact Number
              </h3>
  
              <p className="text-[var(--accent)]">
                +91 95242 24802
              </p>
            </a>
  
            {/* Phone 2 */}
  
            <a
              href="tel:+918939126151"
              className="
                bg-white
                border border-slate-200
                shadow-sm
                rounded-[32px]
                p-10
                text-center
                hover:border-[var(--accent-line)]
                hover:-translate-y-2
                hover:shadow-md
                transition-all
              "
            >
              <div className="text-5xl mb-6">
                ☎️
              </div>
  
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">
                Alternate Contact
              </h3>
  
              <p className="text-[var(--accent)]">
                +91 89391 26151
              </p>
            </a>
  
          </div>
  
          {/* Bottom CTA */}
  
         
  
        </div>
      </section>
    );
  }
