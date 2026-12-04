import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "../ui/Button";
import { business, serviceCategories } from "../../data/business";

export function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(serviceCategories[0].title);
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const lines = [
      `Appointment enquiry — ${business.name}`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : null,
      `Service: ${service}`,
      preferredDate ? `Preferred date: ${preferredDate}` : null,
      notes ? `Notes: ${notes}` : null,
    ].filter(Boolean);

    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `${business.smsHref}?body=${body}`;
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Your name"
            className={inputClass}
          />
        </Field>
        <Field label="Phone" required>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            placeholder="(416) 000-0000"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Email (optional)">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="you@email.com"
          className={inputClass}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Service category">
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputClass}
          >
            {serviceCategories.map((cat) => (
              <option key={cat.id} value={cat.title}>
                {cat.title}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Preferred date">
          <input
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            type="date"
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Anything else we should know?">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Hair goals, texture, questions..."
          className={inputClass}
        />
      </Field>

      <Button type="submit" variant="primary" className="mt-2 w-full sm:w-fit">
        Send Enquiry
        <Send size={15} strokeWidth={2} />
      </Button>

      <p className="text-xs leading-relaxed text-espresso/55">
        Sending opens a text message to our front desk with your details.{" "}
        {sent && "If your messaging app didn't open, call us directly — "}
        This is a request only; appointments are confirmed by the salon, by
        phone, not booked automatically.
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-[0.1em] text-espresso/60">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "border border-espresso/20 bg-ivory px-4 py-3 text-sm text-espresso placeholder:text-espresso/35 outline-none transition-colors focus:border-gold";
