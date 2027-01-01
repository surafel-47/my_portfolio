import { ContactInfos } from "../data/contact-info.js";

export default function ContactSection() {
  return (
    <>
      <div className="max-w-[90vw] mx-auto bg-foreground h-[1px]"></div>

      <section
        id="contact"
        className="py-20 md:py-24 px-6 md:px-12 max-w-7xl mx-auto"
      >
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
            Contact
          </span>
          <h2 className="font-poppins text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mt-2">
            <span className="text-foreground">Get in </span>
            <span className="text-outline">Touch</span>
          </h2>
          <p className="font-poppins text-sm sm:text-base text-secondary-text max-w-xl mx-auto mt-4">
            Feel free to reach out through any of these channels — I&apos;d love
            to hear from you.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ContactInfos.map((contact) => {
            const isDirect =
              contact.link.startsWith("mailto:") ||
              contact.link.startsWith("tel:");

            return (
              <a
                key={contact.id}
                href={contact.link}
                target={isDirect ? undefined : "_blank"}
                rel={isDirect ? undefined : "noopener noreferrer"}
                className="group p-6 bg-background border border-foreground card-btn-shadow animated-fill cursor-pointer flex flex-col justify-between gap-5 text-foreground hover:text-background"
              >
                <div className="flex items-start justify-between gap-3">
                  <i className={`${contact.icon} text-3xl`}></i>
                  <i className="fas fa-arrow-up-right-from-square text-xs opacity-45 group-hover:opacity-100 transition-opacity"></i>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-secondary-text group-hover:text-background/75 transition-colors">
                    {contact.label}
                  </p>
                  <p className="font-poppins text-base sm:text-lg font-bold break-words">
                    {contact.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
