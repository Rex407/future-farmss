"use client";
import { useState } from "react";
import { SITE, SERVICES } from "../data/site";

export default function ContactForm() {
  const [msg, setMsg] = useState("");
  function send(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Name: ${f.get("name")}\nOrganisation: ${f.get("org")}\nService: ${f.get("service")}\n\n${f.get("message")}`;
    // Opens the visitor's email app. For direct delivery, swap this for a fetch() to Formspree/Web3Forms or an API route.
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Consultation request: " + f.get("service"))}&body=${encodeURIComponent(body)}`;
    setMsg("Opening your email app to send the request.");
  }
  return (
    <form onSubmit={send} className="card pad form">
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Organisation<input name="org" autoComplete="organization" /></label>
      <label>Service needed
        <select name="service" defaultValue="General enquiry">
          <option>General enquiry</option>
          {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
        </select>
      </label>
      <label>Message<textarea name="message" required rows={5} /></label>
      <button className="btn green" type="submit">Send Request</button>
      <p role="status" className="note">{msg}</p>
    </form>
  );
}
