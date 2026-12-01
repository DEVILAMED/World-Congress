"use client";

import { useId, useState } from "react";

const qualifications = ["MBBS", "MD/MS", "MDS/BDS", "BAMS/BUMS/BHMS", "Nursing Graduate", "Others"];
const tickets = ["World Congress 2027", "Workshops", "Award"];

export default function InterestForm() {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/register-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your details. Please try again.");
      setStatus("success");
      setMessage("Thank you! Your interest has been registered. The COSCON team will be in touch.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your details. Please try again.");
    }
  }

  return (
    <form className="interest-form" onSubmit={submit} aria-label="Register your interest" aria-busy={status === "sending"}>
      <div className="interest-fields">
        <label htmlFor={`${id}-name`}>Name <span>*</span>
          <input id={`${id}-name`} name="name" autoComplete="name" placeholder="Your full name" required maxLength={120} pattern=".*\S.*" />
        </label>
        <label htmlFor={`${id}-email`}>Email <span>*</span>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={180} />
        </label>
        <div className="interest-phone">
          <label htmlFor={`${id}-code`}>Country code <span>*</span>
            <input id={`${id}-code`} name="countryCode" type="tel" autoComplete="tel-country-code" defaultValue="+91" list={`${id}-codes`} pattern="\+[1-9][0-9]{0,3}" title="Enter a calling code starting with +, for example +91" required maxLength={5} />
            <datalist id={`${id}-codes`}>
              <option value="+91">India</option><option value="+971">United Arab Emirates</option>
              <option value="+1">United States / Canada</option><option value="+44">United Kingdom</option>
              <option value="+61">Australia</option><option value="+65">Singapore</option>
              <option value="+966">Saudi Arabia</option><option value="+977">Nepal</option>
              <option value="+880">Bangladesh</option><option value="+94">Sri Lanka</option>
            </datalist>
          </label>
          <label htmlFor={`${id}-phone`}>Phone number <span>*</span>
            <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel-national" placeholder="Phone number" required pattern="[0-9 \(\)\-]{5,24}" maxLength={24} title="Enter your phone number without the country calling code" />
          </label>
        </div>
        <label htmlFor={`${id}-qualification`}>Qualification <span>*</span>
          <select id={`${id}-qualification`} name="qualification" required defaultValue="">
            <option value="" disabled>Please Select</option>
            {qualifications.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label htmlFor={`${id}-tickets`}>Tickets <span>*</span>
          <select id={`${id}-tickets`} name="tickets" required defaultValue="">
            <option value="" disabled>Please Select</option>
            {tickets.map((value) => <option key={value}>{value}</option>)}
          </select>
        </label>
      </div>
      <div className="interest-form-footer">
        <p>All fields are required. This is an expression of interest; registration is confirmed after payment.</p>
        <button type="submit" className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send"}</button>
      </div>
      <p className={`interest-status ${status === "error" ? "form-error" : ""}`} role={status === "error" ? "alert" : "status"} aria-live="polite">{message}</p>
    </form>
  );
}
