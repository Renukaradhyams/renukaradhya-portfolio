import { useState } from "react";
import { portfolioData } from "@/data/portfolio";

const FORM_ENDPOINT = "https://formspree.io/f/mqenbnqq";
const EMPTY_FORM = { name: "", email: "", message: "", _gotcha: "" };

type Status = "idle" | "sending" | "sent" | "failed";

const Contact = () => {
  const { email, phone, location, linkedin, github } = portfolioData.personalInfo;
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      setForm(EMPTY_FORM);
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  const linkClass = "font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent";

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="contact-title" className="section-title">Let's talk</h2>
          <p className="mt-5 max-w-md">
            I'm open to conversations about software architecture, enterprise systems and
            engineering leadership roles.
          </p>
          <address className="mt-8 space-y-3 not-italic">
            <p><a href={`mailto:${email}`} className={`${linkClass} break-words`}>{email}</a></p>
            <p><a href={`tel:${phone.replace(/-/g, "")}`} className={linkClass}>{phone}</a></p>
            <p>{location}</p>
            <p className="flex gap-6">
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
              <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
            </p>
          </address>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded bg-background p-6 text-foreground sm:p-8">
          <div>
            <label htmlFor="name" className="mb-1 block font-semibold">Your name</label>
            <input id="name" name="name" autoComplete="name" required value={form.name} onChange={handleChange} className="field" />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block font-semibold">Your email</label>
            <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} className="field" />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block font-semibold">Message</label>
            <textarea id="message" name="message" rows={5} required value={form.message} onChange={handleChange} className="field" />
          </div>
          {/* Spam trap: people never see it, and Formspree drops messages that fill it in. */}
          <div className="hidden" aria-hidden="true">
            <input name="_gotcha" tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={handleChange} />
          </div>
          <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-70">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="min-h-7 text-base">
            {status === "sent" && "Message sent. I'll reply by email."}
            {status === "failed" && (
              <span className="text-destructive">
                Your message wasn't sent. Try again, or email{" "}
                <a href={`mailto:${email}`} className="font-semibold underline">{email}</a>.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
